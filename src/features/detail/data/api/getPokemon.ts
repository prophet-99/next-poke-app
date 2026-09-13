// TODO: Refactor this, change domain entity to correct LAYER / + API CONSTANTS
import type { PokemonDetailResponse } from '@/core/api/models/pokemonDetailResponse';
import { adaptToPokemonDetailEntity } from '@/features/detail/data/adapters/adaptToPokemonDetailEntity';
import type { PokemonDetailEntity } from '@/features/detail/domain/entities/PokemonDetailEntity';

const pokemonPromises = new Map<string, Promise<PokemonDetailEntity>>();

export const getPokemon = (pokemonId: string) => {
  const cachedPromise = pokemonPromises.get(pokemonId);
  if (cachedPromise) return cachedPromise;

  const newPromise = fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonId}`
  ).then(async (response) => {
    if (!response.ok)
      throw new Error(`Failed to fetch pokemon with id ${pokemonId}`);

    const parsedData = adaptToPokemonDetailEntity(
      (await response.json()) as PokemonDetailResponse
    );
    return parsedData;
  });
  pokemonPromises.set(pokemonId, newPromise);

  return newPromise;
};
