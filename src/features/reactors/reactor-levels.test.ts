import { describe, expect, it } from "vitest";
import { readReactorLevels } from "./reactor-levels";

const level = (subAttackPower: unknown) => ({
  level: 1,
  skillPower: 21.538,
  subAttackPower,
  enchants: [{ level: 1, stat: "Skill Power", value: 1.149 }],
});

describe("readReactorLevels", () => {
  it("reads a level with Sub Attack Power, or with none", () => {
    expect(
      readReactorLevels({ levels: { "245002082": [level(40), level(null)] } }),
    ).toEqual({ levels: { "245002082": [level(40), level(null)] } });
  });

  it("refuses a level whose Sub Attack Power is neither a number nor null", () => {
    expect(
      readReactorLevels({ levels: { "245002082": [level("40")] } }),
    ).toBeNull();
    expect(
      readReactorLevels({ levels: { "245002082": [level(undefined)] } }),
    ).toBeNull();
  });
});
