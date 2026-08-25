import { useState } from "react";
import { Loader2, Pencil, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { GameForm } from "./GameForm";
import { deleteVideogame, updateVideogame } from "@/services/videogames.service";
import type { VideogameFormValues } from "@/schemas/videogame.schema";
import type { Videogame } from "@/types/videogame.interface";

const CONSOLE_BADGE_COLORS = ["bg-retro-cyan", "bg-retro-yellow", "bg-primary"];

interface GameCardProps {
  game: Videogame;
  index?: number;
}

export const GameCard = ({ game, index = 0 }: GameCardProps) => {
  const [editOpen, setEditOpen] = useState(false);
  const queryClient = useQueryClient();

  const { mutate: removeGame, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteVideogame(game.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["videogames"] });
    },
  });

  const { mutate: editGame, isPending: isUpdating } = useMutation({
    mutationFn: (values: VideogameFormValues) => updateVideogame(game.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["videogames"] });
      setEditOpen(false);
    },
  });

  const badgeColor = CONSOLE_BADGE_COLORS[index % CONSOLE_BADGE_COLORS.length];
  const releaseDateObj = new Date(game.release_date);
  const releaseDate = releaseDateObj.toLocaleDateString("es", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const releaseDateValue = releaseDateObj.toISOString().slice(0, 10);

  return (
    <Card className="rounded-none border-2 border-border bg-card ring-0">
      <CardContent className="grid grid-cols-[minmax(0,2.2fr)_150px_160px_170px_120px] items-center gap-4 px-5">
        <div className="flex min-w-0 flex-col gap-1.5">
          <p className="font-display text-sm tracking-wide text-foreground">
            {game.name.replaceAll("-", " ").toLocaleUpperCase()}
          </p>
          <p className="font-retro line-clamp-2 text-lg leading-snug text-muted-foreground">
            {game.description}
          </p>
        </div>

        <div>
          <span
            className={`inline-block px-2.5 py-1.5 font-display text-[10px] tracking-wide text-primary-foreground ${badgeColor}`}
          >
            {game.console.toUpperCase()}
          </span>
        </div>

        <p className="font-retro text-lg tracking-wide text-foreground/80">
          {releaseDate.toUpperCase()}
        </p>

        {/* Star rating */}
        <div className="flex gap-1">
          {Array.from({ length: 5 }, (_, i) => {
            const filled = i < game.stars;
            return (
              <svg
                key={i}
                width="18"
                height="18"
                viewBox="0 0 20 20"
                shapeRendering="crispEdges"
                className="shrink-0"
              >
                <polygon
                  points="10,1 12,7 19,7 13,11 15,18 10,14 5,18 7,11 1,7 8,7"
                  fill={filled ? "var(--retro-yellow)" : "none"}
                  stroke={
                    filled ? "var(--retro-yellow)" : "var(--muted-foreground)"
                  }
                  strokeWidth={filled ? 1 : 1.5}
                />
              </svg>
            );
          })}
        </div>

        <div className="flex justify-end gap-2">
          {/* Edit button */}
          <Dialog open={editOpen} onOpenChange={setEditOpen}>
            <DialogTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="cursor-pointer rounded-none border-2 border-retro-cyan bg-transparent text-retro-cyan hover:bg-retro-cyan/10 hover:text-retro-cyan"
                />
              }
            >
              <Pencil className="size-4" strokeWidth={2} />
            </DialogTrigger>

            <DialogContent className="font-retro sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="font-display text-sm tracking-wide">
                  EDITAR VIDEOJUEGO
                </DialogTitle>
                <DialogDescription>
                  Actualiza los datos de {game.name}.
                </DialogDescription>
              </DialogHeader>

              <GameForm
                defaultValues={{
                  name: game.name,
                  description: game.description,
                  console: game.console,
                  release_date: releaseDateValue,
                  stars: game.stars,
                }}
                onSubmit={(values) => editGame(values)}
                onCancel={() => setEditOpen(false)}
                isSubmitting={isUpdating}
                submitLabel="GUARDAR CAMBIOS"
              />
            </DialogContent>
          </Dialog>

          {/* Delete button */}
          <Button
            variant="outline"
            size="icon"
            disabled={isDeleting}
            onClick={() => removeGame()}
            className="cursor-pointer rounded-none border-2 border-destructive bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            {isDeleting ? (
              <Loader2 className="size-4 animate-spin" strokeWidth={2} />
            ) : (
              <Trash2 className="size-4" strokeWidth={2} />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
