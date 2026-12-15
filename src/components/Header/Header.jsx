import "../Header/Header.css";
import logo from "/src/images/Logo.svg";
import avatar from "/src/images/Avatar.png";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import { NavLink } from "react-router-dom";

function Header({ onAddButtonClick, weatherData, onMenuButtonClick }) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <div className="header__container">
        <NavLink to="/">
          <img className="header__logo" src={logo} alt="Logo" />
        </NavLink>

        <p className="header__date-and-location">
          {currentDate}, {weatherData.city}
        </p>
      </div>

      <div className="header__user-container">
        <ToggleSwitch />

        <button
          className="header__add-clothes-button"
          onClick={onAddButtonClick}
          type="button"
        >
          +Add clothes
        </button>

        <NavLink className="header__nav-link" to="/profile">
          <span className="header__user-name">Terrence Tegegne</span>
        </NavLink>
      </div>

      <NavLink className="header__nav-link" to="/profile">
        <img className="header__user-avatar" src={avatar} alt="User Avatar" />
      </NavLink>
    </header>
  );
}

export default Header;
