import "../ClothesSection/ClothesSection.css";
import ItemCard from "../ItemCard/ItemCard.jsx";

export default function ClothesSection({
  clothingItems,
  onCardClick,
  onAddButtonClick,
}) {
  
  return (
    <div className="clothes-section">
      <div className="clothes-section__row">
        <p>Your items</p>
        <button type="button" onClick={onAddButtonClick}>
          + Add New
        </button>
      </div>
      <div className="clothes-section__items">
        <ul className="cards__List">
          {clothingItems.map((item) => {
            return (
              <ItemCard
                key={item.id ?? item._id}
                item={item}
                onCardClick={onCardClick}
              />
            );
          })}
        </ul>
      </div>
    </div>
  );
}
