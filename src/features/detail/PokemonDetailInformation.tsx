import type { PokemonDetailEntity } from './domain/entities/PokemonDetailEntity';

interface Props {
  pokemon: PokemonDetailEntity;
}

const PokemonDetailInformation = ({ pokemon }: Props) => {
  const details = [
    ['Especie', 'Pokémon Semilla'],
    ['Altura', `2'4" (0.70 m)`],
    ['Peso', '15.2 lbs (6.9 kg)'],
    ['Habilidades', pokemon.abilities.map(({ name }) => name).join(', ')],
  ];

  return (
    <div>
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
        Una rara semilla le fue plantada en el lomo al nacer. La planta brota y
        crece con este Pokémon.
      </p>

      {details.map(([label, value]) => (
        <div
          key={label}
          className="grid grid-cols-[110px_1fr] gap-3 py-1.5 text-sm"
        >
          <span className="font-semibold text-muted-foreground">{label}</span>
          <span className="font-semibold text-foreground">{value}</span>
        </div>
      ))}
    </div>
  );
};

export default PokemonDetailInformation;
