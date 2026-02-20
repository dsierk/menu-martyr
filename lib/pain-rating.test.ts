import { getPainLabel, getPainDescription, getCalloutConfig } from "./pain-rating";

describe("getPainLabel", () => {
  it("returns correct label for each rating", () => {
    expect(getPainLabel(1)).toBe("Warm-Up");
    expect(getPainLabel(2)).toBe("Committed");
    expect(getPainLabel(3)).toBe("Suffering");
    expect(getPainLabel(4)).toBe("Devout");
    expect(getPainLabel(5)).toBe("Martyrdom");
  });
});

describe("getPainDescription", () => {
  it("returns description for rating 5", () => {
    expect(getPainDescription(5)).toBe("Only the worthy attempt this. Most fail.");
  });

  it("returns description for rating 1", () => {
    expect(getPainDescription(1)).toBe("You've done harder things at work");
  });
});

describe("getCalloutConfig", () => {
  it("returns correct emoji and label for dont-blow-it", () => {
    const config = getCalloutConfig("dont-blow-it");
    expect(config).not.toBeNull();
    expect(config!.emoji).toBe("🔥");
    expect(config!.label).toBe("Don't Blow It");
  });

  it("returns correct emoji for timing-matters", () => {
    const config = getCalloutConfig("timing-matters");
    expect(config!.emoji).toBe("⏱️");
  });

  it("returns correct emoji for point-of-no-return", () => {
    const config = getCalloutConfig("point-of-no-return");
    expect(config!.emoji).toBe("💀");
  });

  it("returns null for none callout type", () => {
    expect(getCalloutConfig("none")).toBeNull();
  });
});
