import type { PokemonEntity } from '@/features/home/domain/entities/PokemonEntity';
import type { PokemonDetailEntity } from '@/features/detail/domain/entities/PokemonDetailEntity';

export const adaptToPokemonEntity = (
  pokemonDetail: PokemonDetailEntity
): PokemonEntity => ({
  id: pokemonDetail.id,
  name: pokemonDetail.name,
  types: pokemonDetail.types,
  abilities: pokemonDetail.abilities.map(({ name, url, isHidden, slot }) => ({
    ability: { name, url },
    isHidden,
    slot,
  })),
  sprites: {
    officialArtwork: pokemonDetail.officialArtwork,
    showdownFront: pokemonDetail.showdownFront,
    showdownBack: pokemonDetail.showdownBack,
  },
});
