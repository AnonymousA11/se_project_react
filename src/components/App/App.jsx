import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { getItems, addItem, deleteItem } from "../../utils/api.js";
import { location, apiKey } from "../../utils/constants.js";
import "../App/App.css";
import "../Header/Header.css";
import "../Main/Main.css";
import "../Footer/Footer.css";
import SideBar from "../SideBar/SideBar.jsx";
import ClothesSection from "../ClothesSection/ClothesSection.jsx";
import Header from "../Header/Header.jsx";
import Main from "../Main/Main.jsx";
import Footer from "../Footer/Footer.jsx";
import ItemModal from "../ItemModal/ItemModal.jsx";
import DeleteItemModal from "../DeleteModal/DeleteModal.jsx";
import Profile from "../Profile/Profile.jsx";
import AddItemModal from "../AddItemModal/AddItemModal.jsx";
import WeatherCard from "../WeatherCard/WeatherCard.jsx";
import { getWeather, filterWeatherData } from "../../utils/weatherApi.js";
import CurrentTemperatureUnitContext from "../../contexts/currentTemperatureUnitContext.js";
import { requestFormReset } from "react-dom";

const App = () => {
  const [weatherData, setWeatherData] = useState({
    type: "cold",
    temp: { F: 999, C: 999 },
    city: "",
  });

  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});
  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");
  const [clothingItems, setClothingItems] = useState([]);

  const handleCardClick = (card) => {
    setActiveModal("preview");
    setSelectedCard(card);
  };

  const closeAllModals = () => {
    setActiveModal("");
  };

  const handleDeleteClick = () => {
    setActiveModal("delete_confirmation");
  };

 

  const onAddItem = (inputValues) => {
    const newCardData = {
      name: inputValues.name,
      imageUrl: inputValues.imageUrl,
      weather: inputValues.weather,
    };

    addItem(newCardData)
      .then((data) => {
        setClothingItems([data, ...clothingItems]);
        closeAllModals();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    getWeather(location, apiKey)
      .then((data) => {
        const filteredData = filterWeatherData(data);
        setWeatherData(filteredData);
      })
      .catch(console.error);

    getItems()
      .then((data) => {
        setClothingItems(data);
      })
      .catch(console.error);
  }, []);

  const handleToggleSwitchChange = () => {
    if (currentTemperatureUnit === "F") {
      setCurrentTemperatureUnit("C");
    } else {
      setCurrentTemperatureUnit("F");
    }
  };

  const onAddButtonClick = () => {
    setActiveModal("add_garment");
  };

  const handleCloseClick = () => {
    setActiveModal("");
  };

  const handleDeleteItem = (id) => {
    deleteItem(id)
      .then(() => {
        const updatedItems = clothingItems.filter((item) => item._id !== id);

        setClothingItems(updatedItems);
        handleCloseClick();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  

  return (
    <>
      <CurrentTemperatureUnitContext.Provider
        value={{ currentTemperatureUnit, handleToggleSwitchChange }}
      >
        <div className="page">
          <div className="page__content">
            <Header
              onAddButtonClick={onAddButtonClick}
              weatherData={weatherData}
            />

            <Routes>
              <Route
                path="/"
                element={
                  <Main
                    weatherData={weatherData}
                    handleCardClick={handleCardClick}
                    clothingItems={clothingItems}
                    currentTemperatureUnit={currentTemperatureUnit}
                  />
                }
              />

              <Route
                path="/profile"
                element={
                  <Profile
                    clothingItems={clothingItems}
                    onCardClick={handleCardClick}
                  />
                }
              />

              <Route
                path="/ClothesSection"
                element={
                  <ClothesSection
                    clothingItems={clothingItems}
                    onCardClick={handleCardClick}
                  />
                }
              />

              <Route
                path="SideBar"
                element={<SideBar username="Terrence Tegegne" />}
              />
            </Routes>
            <AddItemModal
              buttonText="Add garment"
              title="New garment"
              activeModal={activeModal}
              handleCloseClick={handleCloseClick}
              isOpen={activeModal === "add_garment"}
              onAddItem={onAddItem}
            />

            <ItemModal
              activeModal={activeModal}
              card={selectedCard}
              handleCloseClick={handleCloseClick}
              handleDeleteItem={handleDeleteItem}
              handleDeleteClick={handleDeleteClick}
            />

            <DeleteItemModal
              isOpen={activeModal === "delete_confirmation"}
              handleCloseClick={handleCloseClick}
              handleDeleteItem={() => handleDeleteItem(selectedCard._id)}
            />

            
            <Footer />
          </div>
        </div>
      </CurrentTemperatureUnitContext.Provider>
    </>
  );
};

export default App;
