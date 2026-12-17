const getEnvVar = (name: string): string => {
  const value = import.meta.env[`VITE_${name}`];

  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`VITE_${name} is required`);
  }

  return value.trim();
};

export const API_BASE_URL = getEnvVar("API_BASE_URL");


