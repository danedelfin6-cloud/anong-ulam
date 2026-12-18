# Anong Ulam?

*Mas madaling magplano. Mas madaling magtipid.*

A Filipino family meal planner built with React, TypeScript and Vite. Choose a household size, find a dish for ₱150, or fill seven days of breakfast, lunch and dinner. Browse 16 dishes, match ingredients on hand, or try Surprise me.

## How estimates work

Prices are editable examples per listed unit. Recipes start at two servings. Each meal rounds whole pieces, cloves and cans up before combining groceries. Costs use the quantities consumed, excluding unlisted sides, water, salt, fuel and package minimums.

The planner reserves the cheapest possible cost for remaining meals and favors less frequent choices with the available balance. Tight budgets may repeat dishes. If a full week is impossible, the planner shows the minimum and leaves the existing plan intact.

## Local development

Use Node 24. Run `npm ci`, then `npm run dev`. Run `npm test` and `npm run lint` before release. Build with `npm run build` and test offline behavior with `npm run preview`. Publish the contents of dist at the root of the gh-pages branch over HTTPS.

## On your phone

Open the deployed site online first. Use Add to Home Screen in Safari on iPhone or Install app in Chrome on Android. Plans, prices and checklist status live in localStorage in the current browser or installed app. Clearing site data removes them. No login, server database or API key is needed.
