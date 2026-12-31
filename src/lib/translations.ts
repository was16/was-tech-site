/** Pairs each English entry with its Portuguese one, which may be missing. */
export function pairTranslations<English extends { id: string }, Portuguese extends { id: string }>(
  english: English[],
  portuguese: Portuguese[],
) {
  const orphan = portuguese.find(({ id }) => !english.some((entry) => entry.id === id));
  if (orphan) throw new Error(`"${orphan.id}" has a Portuguese file but no English one.`);

  return english.map((entry) => ({
    entry,
    translation: portuguese.find(({ id }) => id === entry.id),
  }));
}
