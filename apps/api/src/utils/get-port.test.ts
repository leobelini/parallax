import { describe, expect, it } from "vitest";
import { getPort } from "./get-port";

describe("getPort", () => {
  it("should return 4000 if PORT is undefined", () => {
    expect(getPort()).toBe(4000);
  });

  it("should throw an error if PORT is not a valid number", () => {
    expect(() => getPort("invalid")).toThrow(
      "Invalid PORT environment variable: invalid.",
    );
  });

  it("should throw an error if PORT is out of range", () => {
    expect(() => getPort("70000")).toThrow(
      "Invalid PORT environment variable: 70000.",
    );
  });

  it("should return the correct port if PORT is valid", () => {
    expect(getPort("3000")).toBe(3000);
  });

  it("should throw an error if PORT is an empty string", () => {
    expect(() => getPort("")).toThrow("Invalid PORT environment variable: .");
  });

  it("should throw an error if PORT is a negative number", () => {
    expect(() => getPort("-1")).toThrow(
      "Invalid PORT environment variable: -1.",
    );
  });

  it.each([["0"], ["65536"]])(
    "should throw an error for invalid PORT values",
    (port) => {
      expect(() => getPort(port)).toThrow();
    },
  );

  it("should throw an error if PORT is a non-integer number", () => {
    expect(() => getPort("3000.5")).toThrow(
      "Invalid PORT environment variable: 3000.5.",
    );
  });

  it.each([["1"], ["65535"]])(
    "should return the correct port for valid PORT values",
    (port) => {
      expect(getPort(port)).toBe(Number(port));
      expect(() => getPort(port)).not.toThrow();
    },
  );
});
