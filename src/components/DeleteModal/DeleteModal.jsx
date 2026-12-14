import "../DeleteModal/DeleteModal.css";
import closeIcon from "../../images/modal_form-close.png";

function DeleteItemModal({ isOpen, handleCloseClick, handleDeleteItem }) {
  return (
    <div className={`modal ${isOpen ? "modal__opened" : ""}`}>
      <div className="delete__modal-content">
        <button
          onClick={handleCloseClick}
          className="modal__close-btn"
          type="button"
        >
          {" "}
          <img src={closeIcon}alt="Close"></img>
        </button>
        <p className="delete__modal-text">
          <span>Are you sure you want to delete this item?</span>
          <span>This action is irreversible.</span>
        </p>

        <button
          className="delete__modal__submit-button"
          onClick={handleDeleteItem}
        >
          Yes, delete item
        </button>

        <button className="delete__modal-cancel" onClick={handleCloseClick}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default DeleteItemModal;
