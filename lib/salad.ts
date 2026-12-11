/** The bonus mission where members send a salad recipe, later collated into one PDF. Matched by title, so any week works. */
export const SALAD_TITLE = "Summer Salad Recipe";
export const isSaladMission = (title: string) => title === SALAD_TITLE;

export const SALAD_LIMITS = { name: 80, ingredients: 1500, method: 3000 };
export type Recipe = { name: string; ingredients: string; method: string };

/** The recipe from the mission form, or null when any part is missing. */
export function parseRecipe(form: FormData): Recipe | null {
  const clean = (key: string, max: number) => String(form.get(key) ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);
  const recipe = {
    name: clean("salad_name", SALAD_LIMITS.name),
    ingredients: clean("ingredients", SALAD_LIMITS.ingredients),
    method: clean("method", SALAD_LIMITS.method),
  };
  return recipe.name && recipe.ingredients && recipe.method ? recipe : null;
}

/** Missions close with their week; the salad one stays open for the rest of the series. */
export const isMissionOpen = (title: string, week: number, now: number) => week === now || (isSaladMission(title) && week < now);
