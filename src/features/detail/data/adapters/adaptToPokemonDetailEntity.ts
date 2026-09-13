import type { PokemonDetailResponse } from '@/core/api/models/pokemonDetailResponse';
import { POKEMON_TYPES } from '@/core/symbols/constants';
import type { PokemonDetailEntity } from '@/features/detail/domain/entities/PokemonDetailEntity';

export const adaptToPokemonDetailEntity = (
  pokemonDetailResponse: PokemonDetailResponse
): PokemonDetailEntity => {
  const primaryType = POKEMON_TYPES.find(
    ({ name }) => name === pokemonDetailResponse.types[0].type.name
  );

  return {
    id: pokemonDetailResponse.id,
    name: pokemonDetailResponse.name,
    types: pokemonDetailResponse.types.map(({ type }) => type.name),
    abilities: pokemonDetailResponse.abilities.map(
      ({ ability, is_hidden, slot }) => ({
        name: ability?.name ?? '',
        url: ability?.url ?? '',
        isHidden: is_hidden,
        slot,
      })
    ),
    stats: pokemonDetailResponse.stats.map(({ stat, base_stat }) => ({
      name: stat.name,
      baseStat: base_stat,
    })),
    officialArtwork:
      pokemonDetailResponse.sprites.other?.['official-artwork'].front_default ??
      '',
    showdownFront:
      pokemonDetailResponse.sprites.other?.showdown.front_default ?? '',
    showdownBack:
      pokemonDetailResponse.sprites.other?.showdown.back_default ?? '',
    backgroundColor: primaryType?.background ?? 'bg-white',
    backgroundColorOverlay:
      primaryType?.backgroundOverlay ?? 'after:bg-gray-100',
    chipBackground: primaryType?.chipBackground ?? 'bg-gray-200',
    chipForeground: primaryType?.foreground ?? 'text-gray-800',
  };
};
