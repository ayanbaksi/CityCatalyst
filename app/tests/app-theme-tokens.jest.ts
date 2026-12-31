import { describe, expect, it } from "@jest/globals";
import { appTheme } from "@/lib/theme/recipes/app-theme";

/** Collects every `{colors.…}` reference used by the semantic color tokens. */
function collectColorReferences(node: unknown, found: Set<string>): void {
  if (typeof node === "string") {
    for (const match of node.matchAll(/\{(colors\.[^}]+)\}/g)) {
      found.add(match[1]);
    }
    return;
  }
  if (node && typeof node === "object") {
    for (const value of Object.values(node)) {
      collectColorReferences(value, found);
    }
  }
}

describe("app theme content colors", () => {
  const references = new Set<string>();
  collectColorReferences(
    appTheme._config.theme?.semanticTokens?.colors?.content,
    references,
  );

  it("finds the references to check", () => {
    expect(references.size).toBeGreaterThan(0);
  });

  it.each([...references])("%s points to a declared color", (reference) => {
    expect(appTheme.token(reference)).toBeDefined();
  });
});
