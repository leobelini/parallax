export function envVariables(env: NodeJS.ProcessEnv) {
  if (typeof env !== "object" || env === null || Array.isArray(env) || Object.keys(env).length === 0) {
    throw new Error("Invalid environment object");
  }

  if (!env.API_URL || typeof env.API_URL !== "string" || env.API_URL.trim() === "") {
    throw new Error("Missing API_URL environment variable");
  }
  return {
    API_URL: env.API_URL
  };
}