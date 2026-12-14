import "../ModalWithForm/ModalWithForm.css";
import closeIcon from "../../images/modal_form-close.png";


function ModalWithForm({
  children,
  buttonText,
  title,
  activeModal,
  isOpen,
  handleCloseClick,
  onSubmit,
  onInvalid,
}) {
  return (
    <div
      name="add_garment"
      className={`modal ${isOpen ? "modal__opened" : ""}`}
    >
      <div className="modal__content">
        <h3 className="modal__title">{title}</h3>
        <button
          onClick={handleCloseClick}
          className="modal__close-btn"
          type="button"
        >
          {" "}
          <img alt="Close" src={closeIcon}></img>
        </button>
        <form
          onSubmit={onSubmit}
          onInvalid={onInvalid}
          className="modal__form"
        >
          {children}

          <button className="modal__submit-button" type="submit">
            {buttonText}
            Add garment
          </button>
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;
