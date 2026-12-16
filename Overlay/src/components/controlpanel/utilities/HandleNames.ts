export const getNameFromPath = (path: string): string =>
  path.split("/").pop()!.replace(/\.[^.]+$/, "");
