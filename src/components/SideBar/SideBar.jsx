import "../SideBar/SideBar.css";
import avatar from "/src/images/Avatar.png";

const username = "Terrence Tegegne";

export default function SideBar() {
    return (
    
    <aside className="sidebar">
    <div className="sidebar__profile">
      <div className= "sidebar__user-name">{username}</div>
      <img
        className="sidebar__avatar"
        src={avatar}
        alt="User avatar"
      />
      </div>

      
      </aside>

      
    );
  }


      