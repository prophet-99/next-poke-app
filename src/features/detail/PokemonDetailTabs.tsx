import { useState } from 'react';

import type { PokemonDetailEntity } from './domain/entities/PokemonDetailEntity';
import PokemonDetailEvolution from './PokemonDetailEvolution';
import PokemonDetailInformation from './PokemonDetailInformation';
import PokemonDetailMoves from './PokemonDetailMoves';
import PokemonDetailStats from './PokemonDetailStats';

const tabs = [
  { id: 'information', label: 'Información' },
  { id: 'stats', label: 'Estadísticas' },
  { id: 'evolution', label: 'Evolución' },
  { id: 'moves', label: 'Movimientos' },
] as const;

type PokemonDetailTabId = (typeof tabs)[number]['id'];

interface Props {
  pokemon: PokemonDetailEntity;
}

const PokemonDetailTabs = ({ pokemon }: Props) => {
  const [activeTab, setActiveTab] = useState<PokemonDetailTabId>('information');
  const tabContent = {
    information: <PokemonDetailInformation pokemon={pokemon} />,
    stats: <PokemonDetailStats pokemon={pokemon} />,
    evolution: <PokemonDetailEvolution />,
    moves: <PokemonDetailMoves />,
  };

  return (
    <>
      <nav
        aria-label="Detalles del Pokémon"
        className="mb-5 flex flex-wrap gap-5 border-b border-border"
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`${tab.id}-tab`}
              type="button"
              role="tab"
              aria-controls={`${tab.id}-panel`}
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px cursor-pointer border-b-2 pb-2 text-sm font-bold transition-colors ${
                isActive
                  ? 'border-current text-foreground'
                  : 'border-transparent text-muted-foreground'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      <section
        id={`${activeTab}-panel`}
        role="tabpanel"
        aria-labelledby={`${activeTab}-tab`}
      >
        {tabContent[activeTab]}
      </section>
    </>
  );
};

export default PokemonDetailTabs;
