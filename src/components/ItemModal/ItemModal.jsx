import { getItems } from "../../utils/api";
import "../ItemModal/ItemModal.css";
import closeIcon from "/src/images/item__modal-close.png";

function ItemModal({
  activeModal,
  handleDeleteItem,
  handleCloseClick,
  handleDelete,
  handleDeleteClick,
  card,
}) {
  return (
    <div className={`modal ${activeModal === "preview" && "modal__opened"}`}>
      <div className="modal__content modal__content_type_preview">
        <button
          onClick={handleCloseClick}
          className="modal__close-btn"
          type="button"
        >
          <img className="modal__close-icon" src={closeIcon} alt="Close" />
        </button>
        <img
          src={card.imageUrl}
          alt={card.name}
          className="modal__item-image"
        />
        <div className="modal__footer">
          <h2 className="modal__caption">{card.name}</h2>
          <p className="modal__weather">Weather:{card.weather}</p>
          <button
            onClick={handleDeleteClick}
            className="delete-Btn"
            type="button"
          >
            Delete item
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemModal;
