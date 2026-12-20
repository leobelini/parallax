import { expect, it } from "vitest";
import { envVariables } from "./env";

it("should throw an error if API_URL is not defined", () => {
  const env = { ...process.env };
  delete env.API_URL;
  expect(() => envVariables(env)).toThrow("Missing API_URL environment variable");
});

it("should return API_URL if defined", () => {
  const env = { ...process.env };
  env.API_URL = "http://localhost:4000";
  const result = envVariables(env);
  expect(result.API_URL).toBe("http://localhost:4000");
});

it("should throw an error if API_URL is an empty string", () => {
  const env = { ...process.env };
  env.API_URL = "";
  expect(() => envVariables(env)).toThrow("Missing API_URL environment variable");
});

it("should throw an error if is an empty object", () => {
  const env = {};
  expect(() => envVariables(env)).toThrow("Invalid environment object");
});

it("should throw an error if API_URL is invalid", () => {
  const env = { ...process.env };

const tests = [
  123 as unknown as string,
  null as unknown as string,
  "   ",
  [] as unknown as string,
  {} as unknown as string,
  undefined as unknown as string,
];

  tests.forEach((testValue) => {
    env.API_URL = testValue;
    expect(() => envVariables(env)).toThrow("Missing API_URL environment variable");
  });
});
