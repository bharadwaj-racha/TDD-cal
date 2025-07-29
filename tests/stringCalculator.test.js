const { add } = require("../src/stringCalculator");

describe("String Calculator", () => {
  test("returns 0 for empty string", () => {
    expect(add("")).toBe(0);
  });

  test("returns number when one number is passed", () => {
    expect(add("3")).toBe(3);
  });

  test("returns sum of two comma-separated numbers", () => {
    expect(add("1,2")).toBe(3);
  });

  test("returns sum of multiple comma-separated numbers", () => {
    expect(add("1,2,3,4")).toBe(10);
  });

  test("supports newline as a valid delimiter", () => {
    expect(add("1\n2,3")).toBe(6);
  });

  test("supports custom delimiter using // syntax", () => {
    expect(add("//;\n1;2")).toBe(3);
  });

  test("throws exception with negative numbers listed", () => {
    expect(() => add("1,-2,3,-5")).toThrow("negative numbers not allowed -2,-5");
  });
});
