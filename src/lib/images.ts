/**
 * Resolves screenshot keys (e.g. "zenith") to hashed asset URLs so the
 * project data can stay plain strings.
 */
const files = import.meta.glob<string>("../assets/work/*.webp", {
  eager: true,
  import: "default",
});

const byName: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  const name = path.split("/").pop()!.replace(/\.webp$/, "");
  byName[name] = url;
}

export type Shots = {
  desktop: string;
  desktop2?: string;
  mobile: string;
  thumb: string;
};

export function shotsFor(key?: string): Shots | undefined {
  if (!key || !byName[key]) return undefined;
  return {
    desktop: byName[key],
    desktop2: byName[`${key}-2`],
    mobile: byName[`${key}-m`],
    thumb: byName[`${key}-sm`],
  };
}

export function allThumbs() {
  return Object.entries(byName)
    .filter(([name]) => name.endsWith("-sm"))
    .map(([name, url]) => ({ key: name.replace(/-sm$/, ""), url }));
}
