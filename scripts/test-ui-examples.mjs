import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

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
