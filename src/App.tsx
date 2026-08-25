import { useQuery } from "@tanstack/react-query";
import { getVideogames } from "./services/videogames.service";
import type { Videogame } from "./types/videogame.interface";
import { Header } from "./components/custom/Header";
import { ColumnHeaders } from "./components/custom/ColumnHeaders";
import { GameCard } from "./components/custom/GameCard";

export const App = () => {
  const { data } = useQuery<Videogame[]>({
    queryKey: ["videogames"],
    queryFn: () => getVideogames(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return (
    <div className="relative min-h-screen overflow-hidden px-14 py-12">
      <div className="retro-scanlines pointer-events-none absolute inset-0 z-10" />
      <div className="retro-vignette pointer-events-none absolute inset-0 z-20" />

      <div className="relative z-0 flex flex-col gap-8">
        <Header gamesCount={data?.length ?? 0} />
        <ColumnHeaders />

        <div className="flex flex-col gap-3.5">
          {data?.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};
