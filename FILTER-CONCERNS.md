# Filter & Sort — Deferred Items

## 1. URL Query Param Persistence
Filters and sort state don't survive page refresh or URL sharing. All state lives in React `useState`.

**What to do:** Sync filter/sort state to URL search params using `useSearchParams` + `useRouter.replace()`. Omit default values to keep URLs clean. Query params: `q`, `status`, `type`, `payment`, `sort`, `dir`.

**Why deferred:** Adds complexity (URL read/write sync, shallow routing). Core filtering works without it.

## 2. Filter Counts in Dropdowns
Dropdowns don't show how many orders match each option (e.g., "Delivered (25)"). Users filter blind.

**What to do:** Compute counts from the full `orders` array (not the filtered subset) for each filter option. Display as `"Delivered (25)"` in each `<select>` option.

**Why deferred:** Nice UX improvement but not blocking. Straightforward to add later — just a `.reduce()` over the full orders array per filter dimension.
