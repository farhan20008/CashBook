import { describe, expect, it } from "vitest";
import { getNavbarRevealDelay, navbarItems, navbarRevealBaseDelay, navbarRevealStepDelay } from "./index";

describe("navbar reveal timing", () => {
  it("computes configured stagger delays for every navbar item", () => {
    const revealTargets = ["nav-brand", ...navbarItems.map((item) => item.id), "nav-app-button"];

    expect(revealTargets.map((_, index) => getNavbarRevealDelay(index))).toEqual(
      revealTargets.map((_, index) => navbarRevealBaseDelay + index * navbarRevealStepDelay),
    );
  });
});