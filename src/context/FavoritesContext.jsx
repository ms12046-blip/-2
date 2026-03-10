import {createContext, useContext, useState} from "react";

const FavoritesContext=createContext();

export function FavoritesProvider({children}) {
  const[favorites, setFavorites]=useState([]);

  const addFavorite=(user)=>{
    setFavorites((prev)=>{
      const exists=prev.some((item)=>item.id === user.id);
      if (exists) return prev;
      return [...prev, user];});};

  const removeFavorite=(id)=>{
    setFavorites((prev)=>prev.filter((user)=>user.id !== id));};

  return(
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}