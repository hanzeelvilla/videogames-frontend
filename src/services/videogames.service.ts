import { api } from "./api";
import type { Videogame } from "../types/videogame.interface";

export const getVideogames = async () => {
  try {
    const response = await api.get<Videogame[]>("/");
    return response.data;
  } catch (error) {
    console.error("Error fetching videogames:", error);
    throw error;
  }
};

export const createVideogame = async (videogame: Omit<Videogame, "id">) => {
  try {
    const response = await api.post("/", videogame);
    return response.data;
  } catch (error) {
    console.error("Error creating videogame:", error);
    throw error;
  }
};

export const updateVideogame = async (
  id: string,
  videogame: Partial<Omit<Videogame, "id">>,
) => {
  try {
    const response = await api.patch(`/${id}`, videogame);
    return response.data;
  } catch (error) {
    console.error("Error updating videogame:", error);
    throw error;
  }
};

export const deleteVideogame = async (id: string) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting videogame:", error);
    throw error;
  }
};
