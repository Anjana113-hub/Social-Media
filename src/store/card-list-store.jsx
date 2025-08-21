import { createContext, useReducer } from "react";

export const CardList = createContext({
  cardList: [],
  addPost: () => {},
  deletePost: () => {},
});

const cardListReducer = (currCardList, action) => {
  let newCardList = currCardList;
  if (action.type === "DELETE_POST") {
    newCardList = currCardList.filter(
      (card) => card.id !== action.payload.cardId
    );
  } else if (action.type === "ADD_POST") {
    newCardList = [action.payload, ...currCardList];
  }
  return newCardList;
};

const CardListProvider = ({ children }) => {
  const [cardList, dispatchCardList] = useReducer(
    cardListReducer,
    DEFAULT_CARD_LIST
  );

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    dispatchCardList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: postTitle,
        body: postBody,
        reactions: reactions,
        userid: userId,
        tags: tags,
      },
    });
  };
  const deletePost = (cardId) => {
    dispatchCardList({
      type: "DELETE_POST",
      payload: {
        cardId,
      },
    });
  };
  return (
    <CardList.Provider value={{ cardList, addPost, deletePost }}>
      {children}
    </CardList.Provider>
  );
};

const DEFAULT_CARD_LIST = [
  {
    id: "1",
    title: "I am learning React",
    body: "Hello, i am Anjana Karmakar",
    reactions: 100,
    userid: "user1",
    tags: ["React", "Frontend", "learn"],
  },
  {
    id: "2",
    title: "I love to create websites ",
    body: "Hi, This side Anjana",
    reactions: 200,
    userid: "user1",
    tags: ["Website", "Learn", "React"],
  },
];
export default CardListProvider;
