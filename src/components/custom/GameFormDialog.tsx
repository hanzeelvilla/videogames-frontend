import type { ReactElement, ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { GameForm } from "./GameForm";
import type { VideogameFormValues } from "@/schemas/videogame.schema";
import type { z } from "zod";
import { videogameSchema } from "@/schemas/videogame.schema";

type VideogameInput = z.input<typeof videogameSchema>;

interface GameFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: ReactElement;
  triggerContent: ReactNode;
  title: string;
  description: string;
  defaultValues?: VideogameInput;
  onSubmit: (values: VideogameFormValues) => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export const GameFormDialog = ({
  open,
  onOpenChange,
  trigger,
  triggerContent,
  title,
  description,
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel,
}: GameFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={trigger}>{triggerContent}</DialogTrigger>

      <DialogContent className="font-retro sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-sm tracking-wide">
            {title}
          </DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <GameForm
          defaultValues={defaultValues}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
          submitLabel={submitLabel}
        />
      </DialogContent>
    </Dialog>
  );
};
