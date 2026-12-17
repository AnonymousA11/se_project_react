import "../ItemCard/ItemCard.css";

const ItemCard = ({ item, onCardClick }) => {
  const handleCardClick = () => {
    onCardClick(item);
  };

 

  return (
    <li className="item-card">
      <h2 className="item-card__name">{item.name}</h2>
      <img
        onClick={() => {
          handleCardClick(item);
        }}
        className="item-card__image"
        src={item.imageUrl}
        alt={item.name}
      />

    </li>
  );
};

export default ItemCard;
