import type { IPoke } from '../../libs/interfaces/pokemon';
import Card from '../Card/Card';

interface CardProps {
  pokemones: IPoke[];
}

function Cards({ pokemones }: CardProps) {
  return (
    <>
      {pokemones.map((poke) => (
        <Card pokemon={poke} />
      ))}
    </>
  );
}

export default Cards;
