# FastAPI

## Router organization

One `APIRouter` per resource, mounted with a versioned prefix in the app assembly, not scattered `@app.get` decorators on the root app:

```python
# routers/users.py
router = APIRouter(prefix="/users", tags=["users"])

# main.py, after the users module registers both routes below
app.include_router(users.router, prefix="/api/v1")
```

Register `/me` before `/{user_id}` on the same router. [FastAPI matches routes in declaration order](https://fastapi.tiangolo.com/tutorial/path-params/#order-matters).

## Dependency injection

`Depends` is the seam for anything request-scoped — a DB session, the current user, a feature-flag check:

```python
def get_session() -> Iterator[Session]:
    with SessionLocal() as session:
        yield session

def get_current_user(
    token: str = Depends(oauth2_scheme),
    session: Session = Depends(get_session),
) -> User:
    ...

@router.get("/me")
def read_me(user: User = Depends(get_current_user)) -> UserResponse:
    return UserResponse.model_validate(user)
```

Chain dependencies (auth depends on session) instead of duplicating session setup per handler. In tests, override with `app.dependency_overrides[get_session] = lambda: test_session` — don't monkeypatch the real one.

## Request/response models

Define an explicit response model. FastAPI validates and filters returned data against it, including ORM attributes when configured; returning an ORM object is not inherently a column leak. Avoid unfiltered serialization or bypassing the response model.

```python
class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    email: str

@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id: int, session: Session = Depends(get_session)) -> UserResponse:
    user = session.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return UserResponse.model_validate(user)
```

Separate read and write schemas (`UserCreate` vs `UserResponse`) when the writable fields differ from the readable ones — a single shared model invites either an over-permissive write or an under-populated read.

## async def vs def

`async def` only when the handler actually awaits something — a DB driver, an HTTP call, `asyncio.sleep`. A plain `def` handler runs in FastAPI's threadpool automatically; forcing `async def` on a sync DB driver (e.g. sync SQLAlchemy) blocks the event loop for every other request instead of just a thread.

Don't call a sync, blocking library from inside `async def` without offloading it (`run_in_threadpool` or a sync driver via `def`) — that's the single most common way to stall a FastAPI service under load.

## Background tasks

`BackgroundTasks` runs fire-and-forget work after the response is sent, in-process:

```python
@router.post("/signup")
def signup(data: SignupRequest, background_tasks: BackgroundTasks) -> UserResponse:
    user = create_user(data)
    background_tasks.add_task(send_welcome_email, user.email)
    return user
```

It is not a task queue. No retries, no persistence — a restart between task-add and task-run loses it silently. Anything that needs a retry policy, a delay, or to survive a deploy belongs in a real queue (Celery, arq, RQ), not `BackgroundTasks`.

## Testing

Use `TestClient` for straightforward checks. Verify that `/users/me` resolves the authenticated user and numeric IDs select the lookup route.
Check the validation response for a malformed ID.

```python
def test_get_user(client: TestClient) -> None:
    response = client.get("/api/v1/users/1")
    assert response.status_code == 200
```

Use `httpx.AsyncClient` with `ASGITransport` when the test needs an event loop. Reuse the project's async runner and lifespan fixture. The example uses pytest's AnyIO plugin, selects asyncio, and assumes `asgi-lifespan` is a declared test dependency. Add missing dependencies through the project's existing dependency workflow.

```python
import pytest
from asgi_lifespan import LifespanManager
from httpx import ASGITransport, AsyncClient

from .main import app


@pytest.fixture
def anyio_backend() -> str:
    return "asyncio"


@pytest.mark.anyio
async def test_get_user_async() -> None:
    async with LifespanManager(app) as manager:
        transport = ASGITransport(app=manager.app)
        async with AsyncClient(transport=transport, base_url="http://test") as client:
            response = await client.get("/api/v1/users/1")
    assert response.status_code == 200
```

`ASGITransport` does not run startup or shutdown. Keep lifespan management when the application uses those events. Use `manager.app` so lifespan state reaches requests. Verify required startup state and shutdown cleanup, not only the response status. Do not start a second lifespan manager around a fixture that already owns it.

Override dependencies per test via `app.dependency_overrides`, clear them in a fixture teardown so one test's override doesn't leak into the next.

## Settings

`pydantic-settings` `BaseSettings` for config — reads env vars and `.env` with the same validation pydantic gives request bodies:

```python
class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")
    database_url: str
    debug: bool = False

settings = Settings()
```

Instantiate once at import time (or behind `lru_cache` if constructing it is expensive), inject via `Depends(get_settings)` where a handler needs it — don't read `os.environ` directly inside route handlers.
