import { use } from 'react';

import PokedexLayout from '@/core/layouts/PokedexLayout';
import { getPokemon } from './data/api/getPokemon';
import PokemonDetailOverview from './PokemonDetailOverview';
import PokemonDetailTabs from './PokemonDetailTabs';

interface Props {
  pokemonId?: string;
}

const PokemonDetailContent = ({ pokemonId }: Props) => {
  const pokemon = use(getPokemon(pokemonId));

  return (
    <PokedexLayout backgroundColor={pokemon.backgroundColor}>
      <PokedexLayout.Overview>
        <PokemonDetailOverview pokemon={pokemon} />
      </PokedexLayout.Overview>

      <PokedexLayout.Content>
        <PokemonDetailTabs pokemon={pokemon} />
      </PokedexLayout.Content>
    </PokedexLayout>
  );
};

export default PokemonDetailContent;
