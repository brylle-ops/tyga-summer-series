export const GOALS = ["Maintain my fitness", "Stay consistent over Christmas", "Keep my strength", "Start February strong"] as const;
export function isGoal(v: string): boolean {
  return (GOALS as readonly string[]).includes(v);
}
