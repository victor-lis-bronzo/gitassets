export function formatCardNames({ name }: { name: string }) {
  return name
    .replaceAll("_", " ")
    .replaceAll("-", " ")
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ")
}
