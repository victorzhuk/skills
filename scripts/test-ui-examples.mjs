import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

test("Telegram main button only submits valid forms and prevents duplicate clicks", async () => {
  const skill = readFileSync(new URL("../skills/typescript/z-ts-telegram-mini-app/SKILL.md", import.meta.url), "utf8");
  const [, example] = skill.match(/^```ts\n(mainButton\.mount\(\);[\s\S]*?)^```/m);
  const state = {};
  let click, change, close;
  let valid = false;
  let calls = 0;
  runInNewContext(example, {
    mainButton: {
      mount() {},
      setParams(params) { Object.assign(state, params); },
      onClick(handler) { click = handler; return () => { click = undefined; }; },
    },
    isFormValid: () => valid,
    onFormChange(handler) { change = handler; return () => { change = undefined; }; },
    onScreenClose(handler) { close = handler; },
    async submit() { calls++; },
  }, { timeout: 500 });
  assert.equal(state.isEnabled, false);
  await click();
  assert.equal(calls, 0);
  valid = true;
  change();
  assert.equal(state.isEnabled, true);
  const pending = click();
  change();
  assert.equal(state.isEnabled, false);
  assert.equal(state.isLoaderVisible, true);
  const duplicate = click();
  valid = false;
  change();
  await Promise.all([pending, duplicate]);
  assert.equal(calls, 1);
  assert.equal(state.isEnabled, false);
  assert.equal(state.isLoaderVisible, false);
  valid = true;
  change();
  const last = click();
  close?.();
  state.text = "Next screen";
  await last;
  assert.equal(state.text, "Next screen");
  assert.equal(click, undefined);
  assert.equal(change, undefined);
});

const source = readFileSync(
  new URL("../skills/typescript/z-interface-kit/references/component-patterns.md", import.meta.url),
  "utf8",
);

// HSL channels in the Tailwind v3 example, converted to sRGB in [0, 1].
function colors(selector) {
  const block = source.split(selector + " {")[1].split("}")[0];
  const tokens = {};
  for (const [, name, h, s, l] of block.matchAll(/--([\w-]+): ([\d.]+) ([\d.]+)% ([\d.]+)%;/g)) {
    const lightness = l / 100;
    const amplitude = (s / 100) * Math.min(lightness, 1 - lightness);
    tokens[name] = [0, 8, 4].map((n) => {
      const k = (n + h / 30) % 12;
      return lightness - amplitude * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    });
  }
  return tokens;
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const theme of [":root", ".dark"]) {
  const palette = { ...colors(":root"), ...colors(theme) };
  for (const role of ["primary", "secondary", "muted", "destructive"]) {
    test(`${theme} ${role} text meets AA on the example surface and hover fills`, () => {
      const hover = new RegExp(`hover:bg-${role}/(\\d+)`, "g");
      const opacities = new Set([1, ...Array.from(source.matchAll(hover), (match) => match[1] / 100)]);
      const foreground = luminance(palette[role + "-foreground"]);
      for (const opacity of opacities) {
        const fill = palette[role].map((v, i) => v * opacity + palette.background[i] * (1 - opacity));
        const background = luminance(fill);
        const ratio = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
        assert.ok(ratio >= 4.5, `${ratio.toFixed(3)}:1 at ${opacity * 100}% opacity`);
      }
    });
  }
}
