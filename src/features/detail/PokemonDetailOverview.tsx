import { useContext } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import type { PokemonDetailEntity } from './domain/entities/PokemonDetailEntity';
import { FavoritePokemonsContext } from '@/core/context/FavoritePokemonsContext';
import { adaptToPokemonEntity } from './data/adapters/adaptToPokemonEntity';

interface Props {
  pokemon: PokemonDetailEntity;
}

const PokemonDetailOverview = ({ pokemon }: Props) => {
  const { favorites, toggleFavorites } = useContext(FavoritePokemonsContext);
  const pokemonEntity = adaptToPokemonEntity(pokemon);
  const isFavorite = favorites.some((fav) => fav.id === pokemonEntity.id);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <Link to="/">
          <ArrowLeft className="rounded-full size-8 text-card/90 transition-colors hover:bg-white/20" />
        </Link>

        <button
          type="button"
          onClick={() => toggleFavorites(pokemonEntity)}
          className={`cursor-pointer top-3 right-3 z-20 grid size-9 place-items-center rounded-full bg-linear-to-br from-slate-950 via-slate-800 to-slate-600 shadow-md transition duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isFavorite ? 'text-amber-300' : 'text-white'}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m12 3 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.92 1.06-6.2L3 9.53l6.22-.9L12 3Z" />
          </svg>
        </button>
      </div>

      <div className="flex items-start justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-card md:text-4xl">
          {pokemon.name}
        </h1>

        <span className="font-display text-lg font-extrabold text-card/90">
          #{String(pokemon.id).padStart(3, '0')}
        </span>
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className="rounded-full bg-white/25 px-3 py-1 text-xs font-bold text-card capitalize"
          >
            {type}
          </span>
        ))}
      </div>

      <div className="relative mt-4 flex justify-center">
        <div className="absolute h-44 w-44 rounded-full bg-white/15 md:h-60 md:w-60" />

        <img
          src={pokemon.officialArtwork}
          alt={pokemon.name}
          className="relative h-48 w-48 object-contain drop-shadow-xl md:h-64 md:w-64"
          draggable={false}
        />
      </div>
    </>
  );
};

export default PokemonDetailOverview;
