import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { DELIVERY_STORE_ID, resetDeliveryCatalogCache, resolveDeliveryMenu } from "../app/delivery/deliveryCatalog.ts";

const STORE = DELIVERY_STORE_ID;

function product(id: string) {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    images: [`https://example.com/${id}.webp`],
    effects: [] as string[],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    importedAt: "2026-11-25T00:00:13.239Z",
    versionId: "fl-20261125000032-203af103",
    products: Array.from({ length: count }, (_, index) => product(String(index + 1))),
    ...extra,
  };
}

const snapshot = [product("snapshot")];

function decide(status: number, data: Record<string, unknown> | null, savedSnapshot = snapshot) {
  return resolveDeliveryMenu({ status, data, storeId: STORE, snapshot: savedSnapshot });
}

test("a 49-product same-store catalog is the live menu", () => {
  resetDeliveryCatalogCache();
  const menu = decide(200, catalog(49));
  assert.equal(menu.length, 49);
  assert.equal(menu[0]?.publicProductId, "1");
  assert.equal(menu[48]?.publicProductId, "49");
  assert.equal(menu.some((item) => item.publicProductId === "snapshot"), false);
});

test("a failed fetch serves the last good menu, else the shipped snapshot", () => {
  resetDeliveryCatalogCache();
  const live = decide(200, catalog(49));
  assert.equal(live.length, 49);
  const kept = decide(500, { ok: false, storeId: STORE });
  assert.equal(kept.length, 49);
  assert.equal(kept[0]?.publicProductId, "1");
  const broken = decide(200, null);
  assert.equal(broken.length, 49);

  resetDeliveryCatalogCache();
  const cold = decide(0, null);
  assert.equal(cold.length, 1);
  assert.equal(cold[0]?.publicProductId, "snapshot");
});

test("another store or an empty list does not replace the last good menu", () => {
  resetDeliveryCatalogCache();
  decide(200, catalog(49));
  const other = decide(200, catalog(2, { storeId: "OTHER", products: [product("other-store")] }));
  assert.equal(other.length, 49);
  assert.equal(other.some((item) => item.publicProductId === "other-store"), false);
  const empty = decide(200, { ok: true, storeId: STORE, products: [] });
  assert.equal(empty.length, 49);
  assert.equal(empty[0]?.publicProductId, "1");
});

test("the delivery page no longer rejects a catalog under 50 products", () => {
  const source = fs.readFileSync("app/delivery/DeliveryContent.tsx", "utf8");
  assert.match(source, /resolveDeliveryMenu/);
  assert.doesNotMatch(source, /length\s*>=\s*50/);
  assert.doesNotMatch(source, /Farmers Link|Telnyx/i);
});
