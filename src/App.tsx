import { useQuery } from "@tanstack/react-query";
import { getVideogames } from "./services/videogames.service";

export const App = () => {
  const { data } = useQuery({
    queryKey: ["videogames"],
    queryFn: () => getVideogames(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  console.log(data);

  return <div>Hello World</div>;
};
