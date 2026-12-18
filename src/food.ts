export type MapNum = Record<string, number>;
export const units: Record<string, [string, number]> = {
  Itlog: ["pc", 9],
  Kamatis: ["pc", 6],
  Sibuyas: ["pc", 10],
  Bawang: ["clove", 1],
  Mantika: ["tbsp", 2],
  Toyo: ["tbsp", 2],
  Suka: ["tbsp", 1],
  Bigas: ["g", 0.055],
  Monggo: ["g", 0.14],
  Malunggay: ["g", 0.1],
  Tokwa: ["g", 0.12],
  Kangkong: ["g", 0.08],
  Sardinas: ["can", 26],
  Talong: ["pc", 14],
  Manok: ["g", 0.21],
  Baboy: ["g", 0.36],
  Sayote: ["pc", 16],
  Luya: ["g", 0.2],
  Patatas: ["pc", 16],
  Kalabasa: ["g", 0.065],
  Gata: ["ml", 0.13],
  Sitaw: ["g", 0.12],
  Misua: ["g", 0.15],
  Galunggong: ["g", 0.22],
  Pandesal: ["pc", 4],
  Kakaw: ["g", 0.7],
  Asukal: ["tbsp", 2],
};
export const originalPrices = Object.fromEntries(
  Object.entries(units).map(([k, v]) => [k, v[1]]),
);

export const market: Record<string, [number, string]> = {
  Itlog: [8.79, "Large white"],
  Kamatis: [5.29, "₱84.57/kg · 16 per kg"],
  Sibuyas: [11, "Local red · ₱153.99/kg · 14 per kg"],
  Bawang: [1.58, "Local · ₱395.77/kg · 4 g"],
  Mantika: [1.53, "Palm · ₱101.98/L · 15 ml"],
  Bigas: [0.04892, "Well milled"],
  Monggo: [0.14546, "Dried green"],
  Talong: [13.22, "₱88.11/kg · 150 g"],
  Manok: [0.20309, "Whole chicken rate"],
  Baboy: [0.31366, "Local kasim before grinding"],
  Sayote: [18.15, "₱51.85/kg · 350 g"],
  Luya: [0.18065, "Local"],
  Patatas: [13.52, "₱148.68/kg · 11 per kg"],
  Kalabasa: [0.06091, "Squash"],
  Sitaw: [0.13184, "Pole sitao"],
  Galunggong: [0.3048, "Local, fresh or chilled"],
  Asukal: [1.02, "Refined · ₱81.49/kg · 12.5 g"],
};
export const prices: MapNum = {
  ...originalPrices,
  ...Object.fromEntries(Object.entries(market).map(([k, v]) => [k, v[0]])),
};
export const scale = (k: string) => (units[k][0] === "g" ? 1000 : 1);
export function migratePrices(saved: MapNum) {
  return Object.fromEntries(
    Object.entries(prices).map(([k, v]) => [
      k,
      saved[k] === originalPrices[k] ? v : (saved[k] ?? v),
    ]),
  );
}
function dish(
  name: string,
  icon: string,
  minutes: number,
  items: MapNum,
  steps: string,
  breakfast = false,
) {
  return { name, icon, minutes, items, steps, breakfast };
}
export const recipes = [
  dish(
    "Ginisang Sardinas",
    "🐟",
    12,
    { Sardinas: 1, Kamatis: 2, Sibuyas: 1, Bawang: 2, Mantika: 1 },
    "Sauté chopped onion and garlic in oil. Add diced tomatoes and soften. Stir in sardines with their sauce and simmer for 5 minutes.",
  ),
  dish(
    "Ginisang Monggo",
    "🌿",
    55,
    { Monggo: 120, Malunggay: 40, Bawang: 3, Kamatis: 1, Mantika: 1 },
    "Rinse beans and simmer in 3 cups water until soft, adding water as needed. Sauté garlic and tomato in oil. Stir into beans with malunggay and simmer for 3 minutes.",
  ),
  dish(
    "Adobong Kangkong",
    "🥬",
    15,
    { Kangkong: 250, Toyo: 2, Suka: 1, Bawang: 3, Mantika: 1 },
    "Fry minced garlic in oil. Add chopped stems, soy sauce and vinegar. Simmer for 2 minutes then toss in leaves until tender.",
  ),
  dish(
    "Tortang Talong",
    "🍆",
    25,
    { Talong: 2, Itlog: 2, Mantika: 2 },
    "Char eggplants until tender. Peel and flatten with a fork. Dip in beaten egg and fry both sides until set and golden.",
    true,
  ),
  dish(
    "Chicken Adobo",
    "🍗",
    45,
    { Manok: 350, Toyo: 3, Suka: 3, Bawang: 5, Mantika: 1 },
    "Brown chicken pieces in oil with crushed garlic. Add soy sauce, vinegar and half a cup of water. Cover and simmer until fully cooked. Uncover and reduce the sauce.",
  ),
  dish(
    "Tinolang Manok",
    "🍲",
    40,
    { Manok: 300, Luya: 20, Sayote: 1, Malunggay: 30, Sibuyas: 1, Mantika: 1 },
    "Sauté ginger and onion in oil. Brown chicken and add 3 cups water. Simmer until chicken is fully cooked. Add sliced sayote until tender and wilt in the leaves.",
  ),
  dish(
    "Tokwa’t Sitaw",
    "🥢",
    20,
    { Tokwa: 200, Sitaw: 120, Toyo: 2, Bawang: 3, Mantika: 2 },
    "Pan-fry tofu cubes in oil until crisp. Add minced garlic and cut beans. Toss with soy sauce and a splash of water until tender.",
  ),
  dish(
    "Ginataang Kalabasa",
    "🎃",
    25,
    { Kalabasa: 250, Sitaw: 100, Gata: 150, Bawang: 2 },
    "Simmer crushed garlic and cubed squash in coconut milk with a splash of water. Add cut beans and cook gently until both are tender.",
  ),
  dish(
    "Pork Giniling",
    "🥘",
    30,
    { Baboy: 200, Patatas: 1, Kamatis: 2, Sibuyas: 1, Toyo: 1 },
    "Brown ground pork with onion. Stir in diced tomatoes, potato, soy sauce and half a cup of water. Simmer until pork is cooked through and potatoes are soft.",
  ),
  dish(
    "Pritong Galunggong",
    "🐟",
    20,
    { Galunggong: 300, Mantika: 3, Suka: 2, Bawang: 2 },
    "Pat cleaned fish dry. Fry on both sides until crisp and cooked through. Serve with vinegar and minced garlic.",
  ),
  dish(
    "Sardinas na may Misua",
    "🍜",
    15,
    { Sardinas: 1, Misua: 80, Bawang: 2, Sibuyas: 1, Mantika: 1 },
    "Sauté onion and garlic in oil. Add sardines with sauce and 2 cups water. Bring to a boil and simmer with misua until soft.",
  ),
  dish(
    "Lugaw sa Luya",
    "🥣",
    35,
    { Bigas: 120, Luya: 15, Bawang: 2, Mantika: 1 },
    "Fry garlic and sliced ginger in oil. Stir in rinsed rice and 4 cups water. Simmer and stir until creamy, adding water as needed.",
    true,
  ),
  dish(
    "Ginisang Itlog",
    "🍳",
    10,
    { Itlog: 3, Kamatis: 2, Mantika: 1 },
    "Soften chopped tomatoes in hot oil. Pour in beaten eggs and gently fold until fully set.",
    true,
  ),
  dish(
    "Champorado",
    "🍫",
    30,
    { Bigas: 120, Kakaw: 20, Asukal: 3 },
    "Simmer rice in 3 cups water until soft. Dissolve cocoa and sugar in a little hot water. Stir into rice and cook until thick.",
    true,
  ),
  dish(
    "Sinangag at Itlog",
    "🍚",
    30,
    { Bigas: 150, Bawang: 4, Mantika: 2, Itlog: 2 },
    "Cook rice and spread out to release steam. Toast garlic in oil and toss in rice. Serve with fried eggs.",
    true,
  ),
  dish(
    "Pandesal at Itlog",
    "🥖",
    12,
    { Pandesal: 4, Itlog: 2, Mantika: 1 },
    "Split and toast pandesal. Scramble eggs in oil until set and divide among rolls.",
    true,
  ),
];
export type Recipe = (typeof recipes)[number];
export function quantities(list: Recipe[], people: number) {
  const sum: MapNum = {};
  for (const r of list)
    for (const [k, n] of Object.entries(r.items)) {
      const amount = (n * people) / 2;
      sum[k] =
        (sum[k] || 0) +
        (["pc", "can", "clove"].includes(units[k][0])
          ? Math.ceil(amount)
          : amount);
    }
  return sum;
}
// Keep half-gram portions at full precision until checkout.
const precision = 1_000_000;
function subtotal(items: MapNum, p: MapNum) {
  return Math.round(
    Object.entries(items).reduce((a, [k, n]) => a + n * p[k], 0) * precision,
  );
}
export function cost(items: MapNum, p: MapNum) {
  return Math.round(subtotal(items, p) / 10000) / 100;
}
export function weekly(limit: number, people: number, p: MapNum) {
  const amounts = recipes.map((r) => subtotal(quantities([r], people), p));
  const choices = Array.from({ length: 21 }, (_, i) =>
    recipes
      .map((_, j) => j)
      .filter((j) => recipes[j].breakfast === (i % 3 === 0))
      .sort((a, b) => amounts[a] - amounts[b]),
  );
  const minimum = choices.reduce((a, c) => a + amounts[c[0]], 0);
  let spare = limit * precision - minimum;
  const plan: number[] = [];
  if (spare >= 0)
    choices.forEach((c, i) => {
      const extra = (j: number) => amounts[j] - amounts[c[0]];
      const count = (j: number) => plan.filter((x) => x === j).length;
      const pick = c
        .filter((j) => extra(j) <= spare)
        .sort(
          (a, b) =>
            count(a) - count(b) ||
            Number(plan.at(-1) === a) - Number(plan.at(-1) === b) ||
            Math.abs(extra(a) - spare / (21 - i)) -
              Math.abs(extra(b) - spare / (21 - i)),
        )[0];
      plan.push(pick);
      spare -= extra(pick);
    });
  return { plan, minimum: Math.ceil(minimum / 10000) / 100 };
}
