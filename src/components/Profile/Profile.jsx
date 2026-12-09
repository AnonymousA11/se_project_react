import "../ClothesSection/ClothesSection.css";
import "../Profile/Profile.css"
import ClothesSection from "../ClothesSection/ClothesSection";
import SideBar from "../SideBar/SideBar";

export default function Profile ({defaultClothingItems, onCardClick, clothingItems}) {
    return (
    
    <section className="profile">
        <SideBar/>
        <ClothesSection clothingItems={clothingItems} onCardClick={onCardClick} defaultClothingItems={defaultClothingItems}/>
       </section>

    );
}