import {useFavorites} from "../../context/FavoritesContext";
import "./UserCard.css";

function UserCard({user}){
  const {addFavorite,removeFavorite,favorites} = useFavorites();

  const isFavorite=favorites.some((u)=>u.id===user.id);

  const toggleFavorite=()=>{
    if (isFavorite){removeFavorite(user.id);} else{addFavorite(user);}};

  return(
    <div className="user-card">
      <img src={user.image} alt={user.firstName} />

      <h3>
        {user.firstName} {user.lastName}
      </h3>

      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>

      <button onClick={toggleFavorite}>
        {isFavorite ? "Remove" : "Add to favorites"}
      </button>
    </div>
  );
}

export default UserCard;