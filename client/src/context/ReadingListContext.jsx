import React, { createContext, useContext, useEffect, useReducer } from "react";


const ReadingListContext = createContext();

const initialState = {
  books: JSON.parse(localStorage.getItem("readingList")) || [],
};

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      return {
        ...state,
        books: [...state.books, action.payload],
      };

    case "REMOVE_BOOK":
      return {
        ...state,
        books: state.books.filter(
          (book) => book.id !== action.payload
        ),
      };

    case "CLEAR_LIST":
      return {
        ...state,
        books: [],
      };

    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(
    readingListReducer,
    initialState
  );

  useEffect(() => {
    localStorage.setItem(
      "readingList",
      JSON.stringify(state.books)
    );
  }, [state.books]);

  return (
    <ReadingListContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  return useContext(ReadingListContext);
}