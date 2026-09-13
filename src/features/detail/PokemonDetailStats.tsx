import type { PokemonDetailEntity } from './domain/entities/PokemonDetailEntity';

const statLabels: Record<string, string> = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'Ataque Especial',
  'special-defense': 'Defensa Especial',
  speed: 'Velocidad',
};

interface Props {
  pokemon: PokemonDetailEntity;
}

const PokemonDetailStats = ({ pokemon }: Props) => {
  return (
    <div className="space-y-3">
      {pokemon.stats.map(({ name, baseStat }) => (
        <div
          key={name}
          className="grid grid-cols-[110px_36px_1fr] items-center gap-3 text-sm"
        >
          <span className="font-semibold text-muted-foreground">
            {statLabels[name] ?? name}
          </span>
          <span className="font-semibold text-foreground">{baseStat}</span>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.min((baseStat / 255) * 100, 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default PokemonDetailStats;
