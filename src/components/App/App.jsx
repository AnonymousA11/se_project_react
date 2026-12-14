import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { getItems, addItem, deleteItem } from "../../utils/api.js";
import { apiKey } from "../../utils/constants.js";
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

const getItemId = (item) => item.id ?? item._id;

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

  useEffect(() => {
    if (!activeModal) return;

    const handleEscClose = (e) => {
      if (e.key === "Escape") {
        closeAllModals();
      }
    };

    document.addEventListener("keydown", handleEscClose);

    return () => {
      document.removeEventListener("keydown", handleEscClose);
    };
  }, [activeModal]);

  const handleDeleteClick = () => {
    setActiveModal("delete_confirmation");
  };

  const onAddItem = (inputValues) => {
    const newCardData = {
      name: inputValues.name,
      imageUrl: inputValues.imageUrl,
      weather: inputValues.weather,
    };

    return addItem(newCardData)
      .then((data) => {
        setClothingItems([data, ...clothingItems]);
        closeAllModals();
        return true;
      })
      .catch((err) => {
        console.error(err);
        return false;
      });
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by this browser.");
    } else {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          const userLocation = {
            latitude: coords.latitude,
            longitude: coords.longitude,
          };

          getWeather(userLocation, apiKey)
            .then((data) => {
              const filteredData = filterWeatherData(data);
              setWeatherData(filteredData);
            })
            .catch(console.error);
        },
        (error) => {
          console.error("Error getting geolocation:", error);
        },
      );
    }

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
    if (id === undefined || id === null) {
      console.error("Cannot delete an item without an ID.");
      return;
    }

    deleteItem(id)
      .then(() => {
        const updatedItems = clothingItems.filter(
          (item) => getItemId(item) !== id,
        );

        setClothingItems(updatedItems);
        handleCloseClick();
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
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
                />
              }
            />

            <Route
              path="/profile"
              element={
                <Profile
                  clothingItems={clothingItems}
                  onCardClick={handleCardClick}
                  onAddButtonClick={onAddButtonClick}
                />
              }
            />

            <Route
              path="/ClothesSection"
              element={
                <ClothesSection
                  clothingItems={clothingItems}
                  onCardClick={handleCardClick}
                  onAddButtonClick={onAddButtonClick}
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
            handleDeleteItem={() => handleDeleteItem(getItemId(selectedCard))}
          />

          <Footer />
        </div>
      </div>
    </CurrentTemperatureUnitContext.Provider>
  );
};

export default App;
