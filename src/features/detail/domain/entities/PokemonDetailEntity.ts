export interface PokemonDetailAbility {
  name: string;
  url: string;
  isHidden: boolean;
  slot: number;
}

export interface PokemonDetailStat {
  name: string;
  baseStat: number;
}

export interface PokemonDetailEntity {
  id: number;
  name: string;
  types: string[];
  abilities: PokemonDetailAbility[];
  stats: PokemonDetailStat[];
  officialArtwork: string;
  showdownFront: string;
  showdownBack: string;
  backgroundColor: string;
  backgroundColorOverlay: string;
  chipBackground: string;
  chipForeground: string;
}
