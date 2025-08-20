import { useContext } from "react";
import Card from "./Card";
import { CardList as CardListDate } from "../store/card-list-store";
const CardList = () => {
  const { cardList } = useContext(CardListDate);
  return (
    <>
      {cardList.map((card) => (
        <Card key={card.id} card={card} />
      ))}
    </>
  );
};
export default CardList;
