import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import {
  videogameSchema,
  type VideogameFormValues,
} from "@/schemas/videogame.schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

type VideogameInput = z.input<typeof videogameSchema>;

const EMPTY_VALUES: VideogameInput = {
  name: "",
  description: "",
  console: "",
  release_date: "",
  stars: 0,
};

interface GameFormProps {
  defaultValues?: VideogameInput;
  onSubmit: (values: VideogameFormValues) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export const GameForm = ({
  defaultValues = EMPTY_VALUES,
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitLabel = "GUARDAR",
}: GameFormProps) => {
  const form = useForm<VideogameInput, unknown, VideogameFormValues>({
    resolver: zodResolver(videogameSchema),
    defaultValues,
  });

  const { errors } = form.formState;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="font-retro">
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel
            htmlFor="name"
            className="font-display text-[11px] tracking-wide"
          >
            NOMBRE
          </FieldLabel>
          <FieldContent>
            <Input id="name" placeholder="Pixel Knight" {...form.register("name")} />
            <FieldError errors={errors.name ? [errors.name] : undefined} />
          </FieldContent>
        </Field>

        <Field data-invalid={!!errors.description}>
          <FieldLabel
            htmlFor="description"
            className="font-display text-[11px] tracking-wide"
          >
            DESCRIPCION
          </FieldLabel>
          <FieldContent>
            <Textarea
              id="description"
              placeholder="Un caballero de 8 bits recorre mazmorras..."
              {...form.register("description")}
            />
            <FieldError
              errors={errors.description ? [errors.description] : undefined}
            />
          </FieldContent>
        </Field>

        <Field orientation="responsive" data-invalid={!!errors.console}>
          <FieldLabel
            htmlFor="console"
            className="font-display text-[11px] tracking-wide"
          >
            CONSOLA
          </FieldLabel>
          <FieldContent>
            <Input id="console" placeholder="NES" {...form.register("console")} />
            <FieldError errors={errors.console ? [errors.console] : undefined} />
          </FieldContent>
        </Field>

        <Field orientation="responsive" data-invalid={!!errors.release_date}>
          <FieldLabel
            htmlFor="release_date"
            className="font-display text-[11px] tracking-wide"
          >
            LANZAMIENTO
          </FieldLabel>
          <FieldContent>
            <Input
              id="release_date"
              type="date"
              {...form.register("release_date")}
            />
            <FieldError
              errors={errors.release_date ? [errors.release_date] : undefined}
            />
          </FieldContent>
        </Field>

        <Field orientation="responsive" data-invalid={!!errors.stars}>
          <FieldLabel
            htmlFor="stars"
            className="font-display text-[11px] tracking-wide"
          >
            ESTRELLAS
          </FieldLabel>
          <FieldContent>
            <Input
              id="stars"
              type="number"
              min={0}
              max={5}
              {...form.register("stars")}
            />
            <FieldError errors={errors.stars ? [errors.stars] : undefined} />
          </FieldContent>
        </Field>
      </FieldGroup>

      <div className="mt-6 flex justify-end gap-2">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="cursor-pointer font-display text-xs tracking-wide"
          >
            CANCELAR
          </Button>
        )}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="cursor-pointer font-display text-xs tracking-wide"
        >
          {isSubmitting ? "GUARDANDO..." : submitLabel}
        </Button>
      </div>
    </form>
  );
};
