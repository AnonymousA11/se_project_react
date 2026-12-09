import { useForm } from "../../hooks/useForm.js";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import closeIcon from "../../images/modal_form-close.png";

const AddItemModal = ({ isOpen, onAddItem, handleCloseClick }) => {
  const defaultValues = {
    name: "",
    imageUrl: "",
    weather: "",
  };

  const { values, handleChange, resetForm } = useForm(defaultValues);

  function handleSubmit(evt) {
    evt.preventDefault();
    onAddItem(values);
    resetForm();
  }

  return (
    <ModalWithForm
      onSubmit={handleSubmit}
      isOpen={isOpen}
      title="New Garment"
      name="new-card"
      handleCloseClick={handleCloseClick}
    >
      <button
        onClick={handleCloseClick}
        className="modal__close-btn"
        type="button"
      >
        {" "}
        <img src={closeIcon}></img>
      </button>
      <label htmlFor="name" className="modal__label">
        Name
        <input
          className="modal__input"
          type="text"
          name="name"
          id="name"
          placeholder="Name"
          minLength="1"
          maxLength="30"
          value={values.name}
          onChange={handleChange}
          
        />
      </label>
      <label  className="modal__label">
        Image
        <input
          className="modal__input modal__input_type_url"
          type="url"
          name="imageUrl"
          id="clothing-link"
          placeholder="Image URL"
          required
          value={values.imageUrl}
          onChange={handleChange}
          
        />
      </label>
      <fieldset className="modal__radio-buttons">
        <legend className="modal__legend">Select the weather type:</legend>

        <input
          value="hot"
          id="hot"
          onChange={handleChange}
          className="modal__radio"
          checked={values.weather === "hot"}
          type="radio"
          name="weather"
          
        />
        <label htmlFor="hot" className="modal__label modal__label_type_radio">
          Hot
        </label>
        <br />

        <input
          value="warm"
          onChange={handleChange}
          id="warm"
          className="modal__radio"
          checked={values.weather === "warm"}
          type="radio"
          name="weather"
        />
        <label htmlFor="warm" className="modal__label modal__label_type_radio">
          Warm
        </label>
        <br />

        <input
          id="cold"
          className="modal__radio"
          checked={values.weather === "cold"}
          type="radio"
          value="cold"
          onChange={handleChange}
          name="weather"
        />
        <label htmlFor="cold" className="modal__label modal__label_type_radio">
          Cold
        </label>
        <br />
      </fieldset>
    </ModalWithForm>
  );
};

export default AddItemModal;
