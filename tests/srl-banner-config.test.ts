import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  DEFAULT_HREF,
  HIDDEN_SIX_RED_LEAF_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
} from "../app/components/sixRedLeafBannerConfig.ts";

const hook = fs.readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const navbar = fs.readFileSync("app/components/Navbar.tsx", "utf8");
const gbp = fs.readFileSync("app/components/GBPLandingPage.tsx", "utf8");

test("SRL banner stays hidden until config explicitly enables this store", () => {
  assert.equal(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG.visible, false);
  assert.match(hook, /useState<SixRedLeafBannerConfig>\(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG\)/);
  assert.match(hook, /setConfig\(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG\)/);
  assert.doesNotMatch(hook, /fail-open/);
  assert.doesNotMatch(hook, /visible:\s*true/);
});

test("SRL banner placements stay on Navbar and the GBP landing page", () => {
  assert.match(navbar, /<SixRedLeafTopBanner \/>/);
  assert.match(gbp, /<SixRedLeafTopBanner \/>/);
  assert.match(banner, /if \(!srl\.visible\) return null;/);
});

test("resolveSixRedLeafBannerConfig fails closed for missing or malformed rows", () => {
  for (const rows of [null, undefined, {}, [], [null], ["bad"], [{ enabled: "true" }], [{ enabled: 1 }]]) {
    assert.deepEqual(resolveSixRedLeafBannerConfig(rows), HIDDEN_SIX_RED_LEAF_BANNER_CONFIG);
  }
});

test("resolveSixRedLeafBannerConfig hides when the fleet switch is off or this store is disabled", () => {
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["PL60"] }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["pl60"] }]).visible, false);
});

test("resolveSixRedLeafBannerConfig shows only when enabled and keeps href and image overrides", () => {
  assert.deepEqual(
    resolveSixRedLeafBannerConfig([
      {
        enabled: true,
        disabled_stores: ["OTHER"],
        href: " https://sixredleaf.com/custom ",
        desktop_image: " https://cdn.example/desktop.webp ",
        mobile_image: "https://cdn.example/mobile.webp",
      },
    ]),
    {
      visible: true,
      href: "https://sixredleaf.com/custom",
      desktopImage: "https://cdn.example/desktop.webp",
      mobileImage: "https://cdn.example/mobile.webp",
    },
  );

  assert.deepEqual(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: [] }]), {
    visible: true,
    href: DEFAULT_HREF,
    desktopImage: null,
    mobileImage: null,
  });
});
