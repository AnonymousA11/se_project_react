import "../SideBar/SideBar.css";
import avatar from "/src/images/Avatar.png";
import logo from "/src/images/Logo.svg";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import ClothesSection from "../ClothesSection/ClothesSection";
import { defaultClothingItems } from "../../utils/constants"; 




const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });


export default function SideBar({username}) {
    return (
    
    <aside className="sidebar">
    <div className="sidebar__profile">
      <div className= "sidebar__user-name">{username}</div>
      {avatar ? (
        <img className="sidebar__avatar"
        src={avatar || avatarDefault}
        alt="user avatar" />

      ) : (
        <span className="sidebar__avatar sidebar__avatar_none">{username?.toUpperCase().charAt(0) || ""} </span>
      
      )}
      </div>

      
      </aside>

      
    );
  }


      