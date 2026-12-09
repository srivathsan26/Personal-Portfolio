import type { SkillItem } from "../data/skills";

export function filterSkills(
  skills: SkillItem[],
  selectedCategory: string,
  searchQuery: string = ""
): SkillItem[] {
  const query = searchQuery.trim().toLowerCase();

  return skills.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    const matchesSearch =
      query === "" ||
      item.name.toLowerCase().includes(query) ||
      item.note.toLowerCase().includes(query) ||
      item.status.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}

export function formatClipboardFeedback(success: boolean, text: string): string {
  if (success) {
    return `Copied "${text}" to clipboard!`;
  }
  return `Unable to auto-copy. Please copy "${text}" manually.`;
}
