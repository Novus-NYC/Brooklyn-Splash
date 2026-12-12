// Joins class names and skips empty ones. No merging: avoid passing two classes that set the same property.
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
