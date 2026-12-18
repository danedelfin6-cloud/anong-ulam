import test from "node:test";
import assert from "node:assert/strict";
import { recipes, prices, weekly, quantities, cost } from "./src/food.ts";
test("Whole ingredients round up per meal and combine", () => {
  assert.equal(quantities([recipes[0], recipes[0]], 3).Sardinas, 4);
  assert.equal(cost(quantities([recipes[0]], 2), prices), 52.27);
});
test("Plans cover a week within the cap or report an infeasible minimum", () => {
  for (const p of [prices, { ...prices, Bigas: 0.24, Manok: 1.5 }])
    for (const people of [1, 2, 3, 4, 5, 8])
      for (const limit of [500, 1000, 1500]) {
        const { minimum, plan } = weekly(limit, people, p);
        assert.equal(plan.length, minimum <= limit ? 21 : 0);
        plan.forEach((j, i) => assert.equal(recipes[j].breakfast, i % 3 === 0));
        assert.ok(
          cost(
            quantities(
              plan.map((j) => recipes[j]),
              people,
            ),
            p,
          ) <= limit,
        );
      }
});

import { migratePrices, originalPrices } from "./src/food.ts";
test("NCR prices migrate without losing local overrides", () => {
  const saved = migratePrices({ ...originalPrices, Manok: 0.25 });
  assert.equal(saved.Manok, 0.25);
  assert.equal(cost({ Galunggong: 300 }, saved), 91.44);
});
