/** An empty selection matches every project. */
export const matchesTechnology = (stack: string[], selected: string) =>
  selected === '' || stack.includes(selected);

/** Technologies used by the projects, most used first, then in alphabetical order. */
export function listTechnologies(stacks: string[][]): string[] {
  const uses = new Map<string, number>();
  for (const name of stacks.flat()) uses.set(name, (uses.get(name) ?? 0) + 1);
  return [...uses.keys()].sort((a, b) => uses.get(b)! - uses.get(a)! || a.localeCompare(b));
}
