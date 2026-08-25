import { useState } from "react";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { GameForm } from "./GameForm";
import { createVideogame } from "@/services/videogames.service";
import type { VideogameFormValues } from "@/schemas/videogame.schema";

interface HeaderProps {
  gamesCount: number;
}

export const Header = ({ gamesCount }: HeaderProps) => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { mutate: addGame, isPending: isCreating } = useMutation({
    mutationFn: (values: VideogameFormValues) => createVideogame(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["videogames"] });
      setOpen(false);
    },
  });

  return (
    <header className="flex flex-wrap items-end justify-between gap-6">
      <div className="flex flex-col gap-2.5">
        <h1 className="font-display text-2xl tracking-wide text-foreground [text-shadow:0_0_6px_var(--primary),0_0_18px_var(--primary)]">
          COLECCION RETRO
        </h1>
        <p className="font-retro text-xl tracking-wide text-muted-foreground">
          {gamesCount} videojuegos guardados
        </p>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              size="lg"
              className="h-auto gap-2.5 border-[3px] border-foreground px-5 py-3.5 font-display text-xs tracking-wide [box-shadow:0_0_10px_color-mix(in_oklch,var(--primary)_40%,transparent),0_0_22px_color-mix(in_oklch,var(--primary)_20%,transparent)] [clip-path:polygon(0_8px,8px_8px,8px_0,calc(100%-8px)_0,calc(100%-8px)_8px,100%_8px,100%_calc(100%-8px),calc(100%-8px)_calc(100%-8px),calc(100%-8px)_100%,8px_100%,8px_calc(100%-8px),0_calc(100%-8px))] cursor-pointer"
            />
          }
        >
          <Plus className="size-4" strokeWidth={3} />
          NUEVO JUEGO
        </DialogTrigger>

        <DialogContent className="font-retro sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-sm tracking-wide">
              NUEVO VIDEOJUEGO
            </DialogTitle>
            <DialogDescription>
              Completa los datos para agregarlo a tu colección.
            </DialogDescription>
          </DialogHeader>

          <GameForm
            onSubmit={(values) => addGame(values)}
            onCancel={() => setOpen(false)}
            isSubmitting={isCreating}
            submitLabel="CREAR"
          />
        </DialogContent>
      </Dialog>
    </header>
  );
};
