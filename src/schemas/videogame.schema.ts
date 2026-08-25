import { z } from "zod";

export const videogameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "El nombre es obligatorio")
    .max(100, "Máximo 100 caracteres"),
  description: z
    .string()
    .trim()
    .min(1, "La descripción es obligatoria")
    .max(500, "Máximo 500 caracteres"),
  console: z.string().trim().min(1, "La consola es obligatoria"),
  release_date: z.coerce.date({ error: "Ingresa una fecha de lanzamiento válida" }),
  stars: z.coerce
    .number()
    .int("Las estrellas deben ser un número entero")
    .min(0, "Mínimo 0 estrellas")
    .max(5, "Máximo 5 estrellas"),
});

export type VideogameFormValues = z.infer<typeof videogameSchema>;

export const updateVideogameSchema = videogameSchema.partial();

export type UpdateVideogameFormValues = z.infer<typeof updateVideogameSchema>;
