import {useFavorites} from "../../context/FavoritesContext";
import UserCard from "../UserCard/UserCard";

function FavoritesPage(){
  const {favorites}=useFavorites();

  if (favorites.length === 0) {
    return <h2>No favorites</h2>;}
  return (
    <div>
      <h1>Favorites</h1>

      {favorites.map((user) => (
        <UserCard key={user.id} user={user} />))}
    </div>
  );
}

export default FavoritesPage;