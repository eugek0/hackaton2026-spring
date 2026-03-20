import z from "zod";

const schema = z.object({
  VITE_SERVER_BASE_URL: z.string().min(1),
});

const _environment = await schema.safeParseAsync(import.meta.env);

if (!_environment.success) {
  throw new Error(
    `Invalid environment variables: ${_environment.error.issues.map((issue) => issue.path).join(", ")}`,
  );
}

export const environment = _environment.data;
