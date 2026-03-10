import {Link} from "react-router-dom";
import {useFavorites} from "../../context/FavoritesContext";
import "./Header.css";

function Header(){
  const { favorites }=useFavorites();
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">Users</Link>
        <nav className="header__nav">
          <Link to="/">Users</Link>
          <Link to="/favorites">
            Favorites ({favorites.length})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;