import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";

type City = { id: number; name: string };
type Country = { id: number; name: string };

export function useLocationDictionaries() {
  const { data: cities = [] } = useQuery({
    queryKey: ["cities"],
    queryFn: async (): Promise<City[]> => (await api.get("/listing-cities")).data.data ?? [],
    staleTime: 10 * 60 * 1000,
  });

  const { data: countries = [] } = useQuery({
    queryKey: ["countries"],
    queryFn: async (): Promise<Country[]> => (await api.get("/country-list")).data.data ?? [],
    staleTime: 60 * 60 * 1000,
  });

  const cityMap = Object.fromEntries(cities.map((c) => [c.id, c.name]));
  const countryMap = Object.fromEntries(countries.map((c) => [c.id, c.name]));

  return { cityMap, countryMap };
}