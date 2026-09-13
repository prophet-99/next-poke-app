import { useEffect, useState } from 'react';

import { useSearchParams } from 'react-router';

import useFetch from '@/core/hooks/useFetch';
import PokedexLayout from '@/core/layouts/PokedexLayout';
import type { PokemonResponse } from './data/models/pokemonResponse';
import type { PokemonDetailResponse } from '@/core/api/models/pokemonDetailResponse';
import { adaptToPokemonEntity } from './data/adapters/adaptToPokemonEntity';
import type { PokemonEntity } from './domain/entities/PokemonEntity';
import PokemonCard from './PokemonCard';
import PokemonSearch from './PokemonSearch';

const PokemonGrid = () => {
  const { data: pokemonResponse } = useFetch<PokemonResponse>(
    'https://pokeapi.co/api/v2/pokemon?limit=10'
  );
  const [pokemons, setPokemons] = useState<PokemonEntity[]>([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';

  const filterdPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (!pokemonResponse?.results) return;

    async function request() {
      const pokemons = await Promise.all(
        pokemonResponse.results.map(async ({ url }) => {
          const rawPokemon = await fetch(url);
          const jsonPokemon =
            await (rawPokemon.json() as Promise<PokemonDetailResponse>);

          return adaptToPokemonEntity(jsonPokemon);
        })
      );

      setPokemons(pokemons);
    }

    void request();
  }, [pokemonResponse]);

  return (
    <PokedexLayout>
      <PokedexLayout.Overview>
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-card md:text-4xl">
            Pokédex
          </h1>
          <span className="font-display text-lg font-extrabold text-card/90">
            60
          </span>
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold text-card">
            Generación I
          </span>
        </div>

        <div className="mt-8">
          <PokemonSearch />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-card/90">
          Selecciona un Pokémon del listado para abrir su ficha completa con
          estadísticas, evoluciones y movimientos.
        </p>
      </PokedexLayout.Overview>

      <PokedexLayout.Content>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] gap-4">
          {filterdPokemons.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      </PokedexLayout.Content>
    </PokedexLayout>
  );
};

export default PokemonGrid;
