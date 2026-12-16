import { useFormWithValidation } from "../../hooks/useFormWithValidation.js";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import closeIcon from "../../images/modal_form-close.png";

const AddItemModal = ({ isOpen, onAddItem, handleCloseClick }) => {
  const defaultValues = {
    name: "",
    imageUrl: "",
    weather: "",
  };

  const {
    values,
    errors,
    handleChange,
    validateForm,
    resetForm,
  } = useFormWithValidation(defaultValues);

  function handleSubmit(evt) {
    evt.preventDefault();

    if (!validateForm()) {
      return;
    }

    onAddItem(values).then((wasAdded) => {
      if (wasAdded) {
        resetForm();
      }
    });
  }

  return (
    <ModalWithForm
      onSubmit={handleSubmit}
      onInvalid={validateForm}
      isOpen={isOpen}
      title="New Garment"
      buttonText="Add garment"
      name="new-card"
      handleCloseClick={handleCloseClick}
    >
      <button
        onClick={handleCloseClick}
        className="modal__close-btn"
        type="button"
      >
        {" "}
        <img alt="Close" src={closeIcon}></img>
      </button>
      <label htmlFor="name" className="modal__label">
        Name
        <input
          className={`modal__input ${errors.name ? "modal__input_invalid" : ""}`}
          type="text"
          name="name"
          id="name"
          placeholder="Name"
          minLength="1"
          maxLength="30"
          required
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && (
          <span className="modal__input-error" aria-live="polite">
            {errors.name}
          </span>
        )}
      </label>
      <label className="modal__label">
        Image
        <input
          className={`modal__input modal__input_type_url ${
            errors.imageUrl ? "modal__input_invalid" : ""
          }`}
          type="url"
          name="imageUrl"
          id="clothing-link"
          placeholder="Image URL"
          required
          value={values.imageUrl}
          onChange={handleChange}
          aria-invalid={Boolean(errors.imageUrl)}
        />
        {errors.imageUrl && (
          <span className="modal__input-error" aria-live="polite">
            {errors.imageUrl}
          </span>
        )}
      </label>
      <fieldset
        className={`modal__radio-buttons ${
          errors.weather ? "modal__radio-buttons_invalid" : ""
        }`}
      >
        <legend className="modal__legend">Select the weather type:</legend>

        <input
          value="hot"
          id="hot"
          onChange={handleChange}
          className="modal__radio"
          checked={values.weather === "hot"}
          type="radio"
          name="weather"
          required
          aria-invalid={Boolean(errors.weather)}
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
          aria-invalid={Boolean(errors.weather)}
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
          aria-invalid={Boolean(errors.weather)}
        />
        <label htmlFor="cold" className="modal__label modal__label_type_radio">
          Cold
        </label>
        <br />
        {errors.weather && (
          <span className="modal__input-error" aria-live="polite">
            {errors.weather}
          </span>
        )}
      </fieldset>
    </ModalWithForm>
  );
};

export default AddItemModal;
