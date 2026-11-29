import { describe, expect, test } from "bun:test";
import { investmentGroups, perVideoPrice } from "./investments";

describe("Preserved investment rules", () => {
  test("one-time video totals remain unchanged", () => {
    expect(investmentGroups[0]?.items.map(({ amount }) => amount)).toEqual([357, 600, 800, 960, 1920, 2400, 2850]);
  });
  test("recurring video totals remain unchanged", () => {
    expect(investmentGroups[1]?.items.map(({ amount }) => amount)).toEqual([880, 1320, 1680, 2000, 3000, 4000]);
  });
  test("additional service totals remain unchanged", () => {
    expect(investmentGroups[2]?.items.map(({ amount }) => amount)).toEqual([70, 100, 100, 100, 230, 180, 100]);
  });
  test("per-video calculation divides total by actual quantity", () => {
    expect(perVideoPrice({ label: "4 vídeos", price: "R$960", amount: 960, videos: 4 })).toBe("R$ 240/vídeo");
    expect(perVideoPrice({ label: "3 vídeos", price: "R$800", amount: 800, videos: 3 })).toBe("R$ 266,67/vídeo");
    expect(perVideoPrice({ label: "12 vídeos", price: "R$2.850", amount: 2850, videos: 12 })).toBe("R$ 237,50/vídeo");
  });
  test("additional services never show a per-video price", () => {
    expect(investmentGroups[2]?.items.map(perVideoPrice)).toEqual([null, null, null, null, null, null, null]);
  });
});
