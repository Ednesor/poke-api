import type { IPoke } from '../../libs/interfaces/pokemon';

interface CardProp {
  pokemon: IPoke;
}

function Card({ pokemon }: CardProp) {
  return (
    <>
      <p>{pokemon.name}</p>
    </>
  );
}

export default Card;
