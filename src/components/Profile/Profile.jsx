import "../ClothesSection/ClothesSection.css";
import "../Profile/Profile.css"
import ClothesSection from "../ClothesSection/ClothesSection";
import SideBar from "../SideBar/SideBar";

export default function Profile ({
    defaultClothingItems,
    onCardClick,
    clothingItems,
    onAddButtonClick,
}) {
    return (
    
    <section className="profile">
        <SideBar  username={username}/>
        <ClothesSection
            clothingItems={clothingItems}
            onCardClick={onCardClick}
            onAddButtonClick={onAddButtonClick}
            defaultClothingItems={defaultClothingItems}
        />
       </section>

    );
}