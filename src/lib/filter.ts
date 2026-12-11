// Which projects a filter shows, and the sentence that announces it. Kept free of page code so it can be unit tested.

export const matches = (selected: string, categories: readonly string[]): boolean => selected === 'All' || categories.includes(selected);

export function announce(selected: string, shown: number): string {
  const count = `${shown} ${shown === 1 ? 'project' : 'projects'}`;
  return selected === 'All' ? `Showing all ${count}` : `Showing ${count} in ${selected}`;
}
