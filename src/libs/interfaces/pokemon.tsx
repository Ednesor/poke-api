// Resultado simple (listado)
export interface IPokeListItem {
  name: string;
  url: string;
}

// Tipos internos del detalle
export interface IPokeType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface IPokeStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

// Detalle completo del Pokémon
export interface IPoke {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: IPokeType[];
  stats: IPokeStat[];
}
