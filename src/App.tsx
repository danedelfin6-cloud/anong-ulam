import { useState, useRef } from "react";
import {
  CookingPot,
  BookOpen,
  CalendarDays,
  ShoppingBasket,
  Wallet,
  Shuffle,
  Minus,
  Plus,
  X,
  Clock,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import {
  recipes,
  prices,
  market,
  scale,
  migratePrices,
  units,
  quantities,
  cost,
  weekly,
  type Recipe,
} from "./food";
const money = (n: number) =>
  "₱" + n.toLocaleString("en-PH", { maximumFractionDigits: 2 });
const tabs = ["Recipes", "Meal plan", "Groceries", "Prices"];
const icons = [BookOpen, CalendarDays, ShoppingBasket, SlidersHorizontal];
const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const meals = ["Breakfast", "Lunch", "Dinner"];
const slots = days.flatMap((d) => meals.map((m) => d + " · " + m));
const initial = {
  people: 2,
  priceVersion: 2,
  p: prices,
  plan: Array<number>(21).fill(-1),
  checked: [] as string[],
  limit: 1000,
};
const key = "ulam-v1";
function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (!saved) return initial;
    return saved.priceVersion === 2
      ? saved
      : { ...saved, priceVersion: 2, p: migratePrices(saved.p) };
  } catch {
    return initial;
  }
}
export default function App() {
  const [data, set] = useState<typeof initial>(read);
  const { people, p, plan, checked, limit } = data;
  const [error, fail] = useState(false);
  const update = (patch: Partial<typeof initial>) => {
    const next = {
      ...data,
      ...patch,
      ...("plan" in patch || "people" in patch ? { checked: [] } : {}),
    };
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      fail(true);
    }
  };
  const [tab, go] = useState(0),
    [query, search] = useState(""),
    [mode, filter] = useState(0),
    [budget, b] = useState("150"),
    [pantry, stock] = useState<string[]>([]);
  const [id, select] = useState(0),
    [slot, choose] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const open = (i: number, s = Math.max(0, plan.indexOf(-1))) => {
    select(i);
    choose(s);
    modal.current?.showModal();
  };
  const r = recipes[id];
  const amount = (x: Recipe) => quantities([x], people);
  const price = (x: Recipe) => cost(amount(x), p);
  const cart = quantities(
    plan.filter((i) => i >= 0).map((i) => recipes[i]),
    people,
  );
  const total = cost(cart, p);
  const { minimum, plan: auto } = weekly(limit, people, p);
  const change = (s: number, i: number) =>
    update({ plan: plan.map((j, k) => (s === k ? i : j)) });
  const match = (x: Recipe) =>
    Object.keys(x.items).filter((k) => pantry.includes(k)).length;
  const list = recipes.filter(
    (x) =>
      (x.name + " " + Object.keys(x.items).join(" "))
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (mode === 1
        ? budget !== "" && price(x) <= +budget
        : mode === 2
          ? match(x) > 0
          : true),
  );
  if (mode === 2) list.sort((a, c) => match(c) - match(a));
  const navigate = (i: number) => {
    go(i);
    window.scrollTo(0, 0);
  };
  const rows = (items: Record<string, number>, shopping = false) =>
    Object.entries(items).map(([k, n]) => (
      <label className="row" key={k}>
        {shopping && (
          <input
            type="checkbox"
            checked={checked.includes(k)}
            onChange={(e) =>
              update({
                checked: e.target.checked
                  ? [...checked, k]
                  : checked.filter((x) => x !== k),
              })
            }
          />
        )}
        <strong>{k}</strong>
        <span>
          {n} {units[k][0]}
        </span>
        {money(n * p[k])}
      </label>
    ));
  return (
    <>
      <header>
        <section>
          <strong className="brand">
            <CookingPot /> Anong Ulam?
          </strong>
          <nav>
            {tabs.map((t, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={t}
                  className={tab === i ? "active" : ""}
                  onClick={() => navigate(i)}
                >
                  <Icon />
                  {t}
                </button>
              );
            })}
          </nav>
          <div className="step">
            <button
              aria-label="Fewer people"
              disabled={people === 1}
              onClick={() => update({ people: people - 1 })}
            >
              <Minus />
            </button>
            {people} {people === 1 ? "person" : "people"}
            <button
              aria-label="More people"
              onClick={() => update({ people: people + 1 })}
            >
              <Plus />
            </button>
          </div>
        </section>
      </header>
      <main>
        {error && (
          <p>Storage unavailable. Changes will last only this session.</p>
        )}
        {tab === 0 ? (
          <>
            <article>
              <small>
                <Wallet /> BUDGET MEAL FINDER
              </small>
              <h1>
                Anong Ulam sa <em>{money(+budget || 0)}?</em>
              </h1>
              <p>Mas madaling magplano. Mas madaling magtipid.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  filter(1);
                  search("");
                }}
              >
                <label>
                  ₱{" "}
                  <input
                    aria-label="Available budget"
                    type="number"
                    required
                    min="0"
                    max="999999"
                    step=".01"
                    value={budget}
                    onChange={(e) => b(e.target.value)}
                  />
                </label>
                <button className="primary">
                  Find budget meals <ArrowRight />
                </button>
              </form>
            </article>
            <div className="line">
              <h2>Lutong Pinoy</h2>
              <button
                className="outline"
                disabled={!list.length}
                onClick={() =>
                  open(
                    recipes.indexOf(
                      list[Math.floor(Math.random() * list.length)],
                    ),
                  )
                }
              >
                <Shuffle /> Surprise me
              </button>
            </div>
            <div className="filters">
              {["All recipes", "Within budget", "Leftovers"].map((t, i) => (
                <button
                  key={t}
                  className={mode === i ? "active" : ""}
                  onClick={() => filter(i)}
                >
                  {t}
                </button>
              ))}
              <input
                type="search"
                placeholder="Search dish or ingredient"
                aria-label="Search recipes"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </div>
            {mode === 2 && (
              <>
                <p>
                  What do you have? Ranked by ingredients in common. Estimates
                  include all ingredients.
                </p>
                <div className="filters">
                  {Object.keys(p).map((k) => (
                    <button
                      key={k}
                      className={pantry.includes(k) ? "active" : ""}
                      onClick={() =>
                        stock(
                          pantry.includes(k)
                            ? pantry.filter((x) => x !== k)
                            : [...pantry, k],
                        )
                      }
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </>
            )}
            <p>
              {list.length} recipes · NCR estimates for {people} ·{" "}
              <button onClick={() => navigate(3)}>Edit prices</button>
            </p>
            <div className="grid">
              {list.map((x) => (
                <button
                  className="card"
                  key={x.name}
                  onClick={() => open(recipes.indexOf(x))}
                >
                  <i>{x.icon}</i>
                  <strong>{x.name}</strong>
                  <span>
                    <Clock /> {x.minutes} min <b>{money(price(x))}</b>
                  </span>
                  {mode === 1 && (
                    <small>{money(+budget - price(x))} left</small>
                  )}
                  {mode === 2 && (
                    <small>
                      {match(x)} of {Object.keys(x.items).length} ingredients
                    </small>
                  )}
                </button>
              ))}
            </div>
            {!list.length && (
              <p>
                {mode === 2 && !pantry.length
                  ? "Select ingredients above."
                  : "No matches. Try another search or budget."}
              </p>
            )}
          </>
        ) : (
          <>
            <h1>{tabs[tab]}</h1>
            {tab === 1 && (
              <>
                <div className="filters">
                  {[500, 1000, 1500].map((n) => (
                    <button
                      key={n}
                      className={limit === n ? "active" : ""}
                      onClick={() => update({ limit: n })}
                    >
                      {money(n)}
                    </button>
                  ))}
                  <button
                    className="primary"
                    disabled={!auto.length}
                    onClick={() => {
                      if (
                        !Object.keys(cart).length ||
                        confirm("Replace your week and reset the checklist?")
                      )
                        update({ plan: auto });
                    }}
                  >
                    Plan 21 meals
                  </button>
                </div>
                {!auto.length && (
                  <p>
                    Cheapest full week for {people} costs {money(minimum)}.
                    Short by {money(minimum - limit)}.
                  </p>
                )}
                <p>
                  {plan.filter((x) => x >= 0).length}/21 meals · {money(total)}{" "}
                  estimated · {money(Math.abs(limit - total))}{" "}
                  {total > limit ? "over" : "left"}
                </p>
                {days.map((d, i) => (
                  <div className="day" key={d}>
                    <strong>{d}</strong>
                    {meals.map((m, j) => {
                      const s = i * 3 + j,
                        x = recipes[plan[s]];
                      return (
                        <div key={m}>
                          {m}{" "}
                          {x && (
                            <button onClick={() => open(plan[s], s)}>
                              {money(price(x))}
                            </button>
                          )}
                          <select
                            aria-label={slots[s]}
                            value={plan[s]}
                            onChange={(e) => change(s, +e.target.value)}
                          >
                            <option value="-1">+ Choose dish</option>
                            {recipes.map((a, k) => (
                              <option key={k} value={k}>
                                {a.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                ))}
                <button className="primary" onClick={() => navigate(2)}>
                  View groceries <ArrowRight />
                </button>
              </>
            )}
            {tab === 2 && (
              <>
                <h2>{money(total)} estimated</h2>
                <p>
                  {checked.length} of {Object.keys(cart).length} bought ·{" "}
                  {money(
                    cost(
                      Object.fromEntries(
                        Object.entries(cart).filter(
                          ([k]) => !checked.includes(k),
                        ),
                      ),
                      p,
                    ),
                  )}{" "}
                  to buy
                </p>
                {rows(cart, true)}
                <button className="primary" onClick={() => navigate(1)}>
                  Edit meal plan
                </button>
              </>
            )}
            {tab === 3 && (
              <>
                <p>
                  Metro Manila ·{" "}
                  <a
                    href="https://www.da.gov.ph/wp-content/uploads/2026/12/Weekly-Average-Prices-December-7-13-2026.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    DA averages, Dec 7–13, 2026
                  </a>
                  . Piece weights are estimates. Edit prices to match your
                  market.
                </p>
                {Object.entries(p).map(([k, v]) => (
                  <label key={k} className="row">
                    <strong>
                      {k}
                      <small>
                        {v !== prices[k]
                          ? "Custom"
                          : (market[k]?.[1] ?? "Sample estimate")}
                      </small>
                    </strong>
                    <span>₱/{scale(k) === 1000 ? "kg" : units[k][0]}</span>
                    <input
                      type="number"
                      min="0"
                      step=".01"
                      value={Number((v * scale(k)).toFixed(2)) || ""}
                      placeholder="0"
                      onChange={(e) =>
                        update({
                          p: {
                            ...p,
                            [k]: Math.max(
                              0,
                              Math.round(+e.target.value * 100) /
                                (100 * scale(k)),
                            ),
                          },
                        })
                      }
                    />
                  </label>
                ))}
                <button
                  className="outline"
                  onClick={() => update({ p: prices })}
                >
                  Restore estimates
                </button>
              </>
            )}
          </>
        )}
        <footer>
          Metro Manila · Dec 7–13, 2026 DA averages and sample estimates ·
          Ingredient portions only, not full packs · Water, salt and side dishes
          excluded. Whole items round up per meal. Changing servings or meals
          resets shopping checks. Saved on this device.
        </footer>
      </main>
      <dialog ref={modal}>
        <button
          aria-label="Close"
          className="close"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <h2>
          {r.icon} {r.name}
        </h2>
        <p>
          Serves {people} · {r.minutes} min · {money(price(r))} est.{" "}
          {mode === 1 &&
            tab === 0 &&
            " · " + money(+budget - price(r)) + " left"}
        </p>
        {rows(amount(r))}
        <h3>How to cook</h3>
        <p>
          {r.steps
            .replace(
              /(\d+) cups/g,
              (_, n) => String((+n * people) / 2) + " cup(s)",
            )
            .replace("half a cup", String(0.25 * people) + " cup(s)")}
        </p>
        <select
          aria-label="Meal slot"
          value={slot}
          onChange={(e) => choose(+e.target.value)}
        >
          {slots.map((s, i) => (
            <option key={i} value={i}>
              {s} {recipes[plan[i]]?.name}
            </option>
          ))}
        </select>
        <button
          className="primary"
          onClick={() => {
            change(slot, id);
            modal.current?.close();
            navigate(1);
          }}
        >
          {plan[slot] >= 0 ? "Replace meal" : "Add to plan"}
        </button>
      </dialog>
    </>
  );
}
