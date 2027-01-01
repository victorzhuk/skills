---
name: z-selfhost-deploy
description: "Deploy and recover services on a VPS with Compose, systemd, a TLS proxy, and offsite backups. Use [[z-k8s-deploy]] for Kubernetes."
---

# Deploy a service to a VPS

Use [[z-dokploy-cli]] first when an existing Dokploy service owns deployment.
Before live host changes or checks, verify shell, SSH, sudo, second-host probe, and scratch-restore host access; report `BLOCKED` with operator handoff commands when an external or scratch host is unavailable.

## Run the service

```yaml
services:
  app:
    image: registry.example.com/app:1.4.2   # never :latest in prod
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "/usr/local/bin/check-health", "http://localhost:8080/healthz"]
      interval: 30s
      timeout: 3s
      retries: 3
    deploy:
      resources:
        limits: { cpus: "1.0", memory: 512M }
    networks: [app-net]

networks:
  app-net: {}
```

Set the restart policy to match operator intent. `unless-stopped` preserves a deliberate stop across daemon restart.
Pin a release tag or immutable digest. Inspect the effective CPU and memory limits on the running container.
Keep private services on project-scoped networks.

This example assumes the image includes a probe at `/usr/local/bin/check-health`.
Use an application probe that returns 0 only for the documented status and body, and 1 on failure.
Reject redirects and bound the request inside the container timeout.
For HTTP 200 and one JSON object with `status` equal to `"ok"`, see the Bash probe in [[z-qa-api]].
Verify the executable and its dependencies in the built image. Test healthy, failing, redirected and stalled responses.

For a native daemon, configure a systemd service.

```ini
[Unit]
Description=app
After=network-online.target
Wants=network-online.target

[Service]
EnvironmentFile=/etc/app/app.env
ExecStart=/usr/local/bin/app
Restart=on-failure
RestartSec=5
User=app

[Install]
WantedBy=multi-user.target
```

The wait-online service can delay startup until local network configuration completes. Remote dependencies can still be unavailable.
Handle reconnection and restrict access to environment files.

## Route HTTPS traffic

For a Caddy container, put Caddy and the application on a network where `app` resolves to the backend.

```
app.example.com {
    reverse_proxy app:8080
}
```

For Traefik, configure the Docker provider, entry point, and certificate resolver before using these labels.

```yaml
labels:
  - traefik.enable=true
  - traefik.http.routers.app.rule=Host(`app.example.com`)
  - traefik.http.routers.app.entrypoints=websecure
  - traefik.http.routers.app.tls.certresolver=le
  - traefik.http.services.app.loadbalancer.server.port=8080
```

Select one proxy for each listening address and port. Check DNS, certificate issuance, backend reachability, and renewal.

## Protect and recover the host

- Store offsite backups of required volumes and databases. Use a database dump or a supported consistent backup.
- Restore an isolated copy periodically. Exercise the application against the restored data.
- Before disabling root/password login or enabling firewall rules, obtain explicit approval, back up the active `sshd`/firewall config, and verify a separate non-root sudo key login. If the separate login test fails, roll back immediately and stop.
- Keep the existing SSH session open. Check `sshd -t` and effective settings with `sshd -T`. Include connection parameters when `Match` rules apply.
- For key-only access, require `AuthenticationMethods publickey` and enable `PubkeyAuthentication`. Disable password authentication.
- After reload, test a separate key login and the rejected password-only and keyboard-interactive methods.
- Permit the actual SSH port before enabling the firewall. Allow only intended public service ports.
- Check Docker exposure from another host. Published ports can follow forwarding rules outside ordinary UFW input rules.
- Apply the project's security update policy. Use fail2ban when its additional controls address an identified need.

## Check the service

Set `HEALTH_PROBE` to the verified probe executable on the test host. Check the public route through the proxy.

```sh
docker compose config -q                    # syntax + resolution check, no output on success
"$HEALTH_PROBE" https://app.example.com/healthz
# restore drill: restore the latest backup onto a scratch instance and confirm the app boots against it
```
