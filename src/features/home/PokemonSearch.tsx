import type { ChangeEvent } from 'react';
import { useSearchParams } from 'react-router';

const PokemonSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchValue = searchParams.get('search') || '';

  const handleSearchChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const urlSearch = new URLSearchParams(searchParams);

    if (target.value.trim()) {
      urlSearch.set('search', target.value.trim());
    } else {
      urlSearch.delete('search');
    }

    setSearchParams(urlSearch, { replace: true });
  };

  return (
    <section className="relative">
      <input
        placeholder="Buscar Pokémon..."
        aria-label="Buscar Pokémon"
        className="w-full rounded-2xl bg-white/25 py-3 pl-11 pr-4 text-sm font-semibold text-card outline-none backdrop-blur-sm placeholder:text-card/80 focus:ring-2 focus:ring-white/60"
        value={searchValue}
        onChange={handleSearchChange}
      />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        className="lucide lucide-search pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-card/80"
        aria-hidden="true"
      >
        <path d="m21 21-4.34-4.34"></path>
        <circle cx="11" cy="11" r="8"></circle>
      </svg>
    </section>
  );
};

export default PokemonSearch;
