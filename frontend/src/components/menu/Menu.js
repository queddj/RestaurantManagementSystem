import React, { useEffect, useState, useContext } from "react";
import { BasketContext } from "../basket/BasketContext";
import "./Menu.css";
import "./../App.css";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:8080";

const Menu = () => {
  const [menuData, setMenuData] = useState(() => {
    const savedMenu = localStorage.getItem("menuData");
    return savedMenu ? JSON.parse(savedMenu) : [];
  });
  const [searchInput, setSearchInput] = useState("");
  const { addToBasket } = useContext(BasketContext);
  const [editingItem, setEditingItem] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [filters, setFilters] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [dropdownVisible, setDropdownVisible] = useState(false);
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const [userRole, setUserRole] = useState('');
  const [expandedImage, setExpandedImage] = useState(null);

  const [userRole, setUserRole] = useState(
    () => localStorage.getItem("role") || "CUSTOMER"
  );

  const fetchMenuItems = async (newUpdate) => {
    try {
      const categoryResponse = await fetch(
        `${API_BASE_URL}/api/menu-categories`
      );
      if (!categoryResponse.ok) throw new Error("Categories fetch failed");
      const categories = await categoryResponse.json();

      const subCategoryResponse = await fetch(
        `${API_BASE_URL}/api/menu-sub-categories`
      );
      if (!subCategoryResponse.ok)
        throw new Error("Subcategories fetch failed");
      const subCategories = await subCategoryResponse.json();

      const itemDB = await fetch(`${API_BASE_URL}/api/menu`);
      const items = await itemDB.json();

      const unavailableItemDB = await fetch(
        `${API_BASE_URL}/api/menu/unavailable-items`
      );
      const unavailableItems = await unavailableItemDB.json();
      const unavailableMenuIDs =
        unavailableItems.length > 0
          ? unavailableItems.map(
              (unavailableItem) => unavailableItem.menuItem.menuID
            )
          : [];
      // console.log("Categories:", categories);
      // console.log("Subcategories:", subCategories);
      // console.log("Items:", items);

      const categorisedMenu = categories.map((category) => {
        //console.log("Checking category:", category); // check what category looks like
        //console.log("Items array before filtering:", items);

        const filteredItems = items.filter((item) => {
          // console.log("Checking item:", item); // check what item looks like
          // console.log("Checking item:", item); // check item structure
          // console.log("Comparing:", item.category.categoryID, category.categoryID); // show comparing ids
          return item.category.categoryID === category.categoryID; // add items matching category
        });

        window.onscroll = function () {
          const backToTopBtn = document.getElementById("backToTop");
          if (!backToTopBtn) return; // Prevents the error if the element is not found

          // Show button after scrolling 500px, hide otherwise
          if (window.scrollY > 500) {
            backToTopBtn.style.display = "block";
          } else {
            backToTopBtn.style.display = "none";
          }
        };

        return {
          category: category.categoryName,
          description: category.description,
          items: filteredItems.map((item) => {
            //console.log("Subcategories Data:", subCategories);
            // console.log("Item subcategoryID:", item.subcategory ? item.subcategory.subcategoryID: "No subcategory");

            const subcategoryName =
              subCategories.find(
                (sub) => sub.subcategoryID === item.subcategory?.subcategoryID
              )?.subcategoryName || "";

            // console.log(`Resolved subcategory for ${item.name}:`, subcategoryName)

            // console.log(item.allergens);

            return {
              id: item.menuID,
              name: item.name,
              description: item.description,
              price: `£${item.price.toFixed(2)}`,
              dietary: `${item.vegan ? "V" : ""} ${
                item.vegetarian ? "VG" : ""
              } ${item.glutenFree ? "GF" : ""}`.trim(),
              calories: item.calories,
              allergens: item.allergens
                ? item.allergens
                    .split(",")
                    .map((allergen) => {
                      if (allergen.trim() === "D") return "Dairy";
                      if (allergen.trim() === "N") return "Nuts";
                      if (allergen.trim() === "E") return "Eggs";
                    })
                    .filter(Boolean)
                    .join(", ")
                : "",
              // vegan: item.vegan,
              // vegetarian: item.vegetarian,
              subcategory: subcategoryName, // add subcategory name here
              available: !unavailableMenuIDs.includes(item.menuID),
            };
          }),
        };
      });

      setMenuData(categorisedMenu);
      localStorage.setItem("menuData", JSON.stringify(categorisedMenu));
      localStorage.setItem("menuDataTimestamp", newUpdate);
    } catch (error) {
      console.error("Error fetching items", error);
      localStorage.removeItem("menuData");
    }
  };

  const updateMenuVersion = async () => {
    const currentTimestamp = new Date().getTime();
    try {
      await fetch(`${API_BASE_URL}/api/menu/version`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ lastUpdated: currentTimestamp }),
      });

      localStorage.setItem("menuDataTimestamp", currentTimestamp.toString());
    } catch (error) {
      console.error("Error updated menu timestamp", error);
    }
  };

  const toggleAvailability = async (categoryIndex, itemId) => {
    const updatedMenu = menuData.map((category, index) => {
      if (index === categoryIndex) {
        return {
          ...category,
          items: category.items.map((item) =>
            item.id === itemId ? { ...item, available: !item.available } : item
          ),
        };
      }
      return category;
    });

    setMenuData(updatedMenu);
    localStorage.setItem("menuData", JSON.stringify(updatedMenu));
    // localStorage.set
    // await updateMenuVersion();

    const item = menuData[categoryIndex].items.find((i) => i.id === itemId);
    if (!item) return;

    const endpoint = `${API_BASE_URL}/api/menu/unavailable-items`;

    try {
      if (item.available) {
        await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ menuID: item.id }),
        }); // Mark as unavailable
      } else {
        await fetch(endpoint, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ menuID: item.id }),
        }); // Mark as available
      }
    } catch (error) {
      console.error("Error updating availability:", error);
    }
    await updateMenuVersion();
  };

  const toggleImageSize = (category) => {
    setExpandedImage(expandedImage === category ? null : category);
  };

  const categoryImages = {
    "Small Plates": ["/images/smallPlates1.jpg", "/images/smallPlates2.jpg"],
    Nibbles: ["/images/nibbles.jpg", "/images/nibbles2.jpg"],
    "Bigger Plates": ["/images/biggerPlates1.jpg", "/images/biggerPlates2.jpg"],
    Platitos: ["/images/platitos.jpg", "/images/platitos2.jpg"],
    Quesadillas: ["/images/quasadillas.jpg"],
    Sides: ["/images/sides2.jpg", "/images/sides1.jpg"],
    Desserts: ["/images/dessert1.jpg", "/images/dessert2.jpg"],
    "Chef's Specialties": ["/images/chef1.jpg", "/images/chef2.jpg"],
  };

  const getSubcategoryImages = (subcategory) => {
    const formattedSubcategory = subcategory.replace(/\s+/g, "").toLowerCase();
    return imageFiles.filter((image) =>
      image.toLowerCase().includes(formattedSubcategory)
    );
  };

  const handleEditClick = (categoryIndex, item) => {
    setEditingItem({ categoryIndex, id: item.id });
    setEditValues({
      name: item.name,
      description: item.description,
      price: item.price,
    });
  };

  const saveEdit = async () => {
    const itemToUpdate = menuData[editingItem.categoryIndex].items.find(
      (item) => item.id === editingItem.id
    );
    if (!itemToUpdate) return;
    const updatedItem = {
      ...itemToUpdate,
      ...editValues,
      price: parseFloat(editValues.price.replace("£", "")),
    };

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/menu/${updatedItem.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedItem),
        }
      );

      if (!response.ok) throw new Error("Failed to update menu item");
      const updatedMenu = menuData.map((category, index) => {
        if (index === editingItem.categoryIndex) {
          return {
            ...category,
            items: category.items.map((item) =>
              item.id === editingItem.id ? { ...item, ...editValues } : item
            ),
          };
        }
        return category;
      });
      setMenuData(updatedMenu);
      localStorage.setItem("menuData", JSON.stringify(updatedMenu));
      setEditingItem(null);

      await updateMenuVersion();
    } catch (error) {
      console.error("Error updating menu item:", error);
      alert(`Warning: ${error.message}\nDon't include non-numeric characters`);
    }
  };

  // useEffect(() => {
  //   console.log("Updated menu data:", menuData);
  // }, [menuData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditValues((prevValues) => ({ ...prevValues, [name]: value }));
  };

  const addToBasketHandler = (item) => {
    addToBasket(item);
  };

  useEffect(() => {
    const getMenuData = async () => {
      // const currentTime = new Date().getTime();
      const storedMenu = localStorage.getItem("menuData");
      const storedTimestamp = localStorage.getItem("menuDataTimestamp");
      const storedRole = localStorage.getItem("role");
      //const storedVersion = localStorage.getItem("menuVersion");

      try {
        const versionResponse = await fetch(`${API_BASE_URL}/api/menu/version`);
        const { lastUpdated } = await versionResponse.json();

        if (!storedMenu || storedTimestamp !== lastUpdated) {
          await fetchMenuItems(new Date().getTime());
        } else {
          setMenuData(JSON.parse(storedMenu));
        }
      } catch (error) {
        console.error("Error fetching menu version", error);
      }

      if (storedRole) {
        setUserRole(storedRole);
      } //else{setUserRole("CUSTOMER")};
      // }
      // if(!storedMenu || !storedTimestamp || currentTime !== storedTimestamp){
      //   await fetchMenuItems();
      // }else{
      //   setMenuData(JSON.parse(storedMenu));
      // }

      // await fetchMenuItems();
    };

    getMenuData();
    // localStorage.removeItem('menuData');
    // if(!menuData.length){
    //   getMenuData();
    // }
  }, []);

  const handleFilterChange = (e) => {
    const { value } = e.target;
    setFilters((prevFilters) =>
      prevFilters.includes(value)
        ? prevFilters.filter((filter) => filter !== value)
        : [...prevFilters, value]
    );
  };

  const handleAllergenFilterChange = (e) => {
    const { value } = e.target;
    setFilters((prevFilters) =>
      prevFilters.includes(value)
        ? prevFilters.filter((filter) => filter !== value)
        : [...prevFilters, value]
    );
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    if (name === "minPrice") setMinPrice(value);
    else setMaxPrice(value);
  };

  const toggleDropdown = () => setDropdownVisible(!dropdownVisible);

  return (
    <div className="menu-container">
      <div className="welcome-section">
        <img
          src="/images/welcomePage.jpg"
          alt="Welcome"
          className="welcome-image"
        />
        <div className="welcome-text">
          <h1>Explore Our Menu</h1>
          <p>Delicious dishes inspired by Mexican cuisine</p>
        </div>
      </div>

      {/* Sticky Navigation */}
      <div className="sticky-nav">
        <ul>
          {menuData.map((category, index) => (
            <li key={index}>
              <a
                href={`#${category.category
                  .replace(/\s+/g, "-")
                  .toLowerCase()}`}
              >
                {category.category}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Search and Filters */}
      <input
        type="text"
        placeholder="Search menu..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="search-input"
      />
      <button onClick={() => setDropdownVisible(!dropdownVisible)}>
        Filter
      </button>

      {dropdownVisible && (
        <div className="dropdown">
          <div>
            <label>
              Vegan
              <input
                type="checkbox"
                value="Vegan"
                onChange={handleFilterChange}
                checked={filters.includes("Vegan")}
              />
            </label>
          </div>
          <div>
            <label>
              Vegetarian
              <input
                type="checkbox"
                value="Vegetarian"
                onChange={handleFilterChange}
                checked={filters.includes("Vegetarian")}
              />
            </label>
          </div>
          <div>
            <label>
              Gluten-Free
              <input
                type="checkbox"
                value="Gluten-Free"
                onChange={handleFilterChange}
                checked={filters.includes("Gluten-Free")}
              />
            </label>
          </div>
          <div>
            <label>
              Min Price
              <input
                type="number"
                name="minPrice"
                value={minPrice}
                onChange={handlePriceChange}
              />
            </label>
            <div>
              <label>
                Max Price
                <input
                  type="number"
                  name="maxPrice"
                  value={maxPrice}
                  onChange={handlePriceChange}
                />
              </label>
            </div>
            <div>
              <p>Filtering out allergens:</p>
            </div>
            <label>
              Eggs
              <input
                type="checkbox"
                value="E"
                onChange={handleAllergenFilterChange}
                checked={filters.includes("E")}
              />
            </label>
          </div>
          <div>
            <label>
              Nuts
              <input
                type="checkbox"
                value="N"
                onChange={handleAllergenFilterChange}
                checked={filters.includes("N")}
              />
            </label>
          </div>
          <div>
            <label>
              Dairy
              <input
                type="checkbox"
                value="D"
                onChange={handleAllergenFilterChange}
                checked={filters.includes("D")}
              />
            </label>
          </div>
        </div>
      )}

      {/* Back to Top Button */}
      <button
        id="backToTop"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑ <span>Back to the Top</span>
      </button>

      {/* Menu Categories */}
      {menuData.map((category, categoryIndex) => {
        const filteredItems = category.items.filter(
          (item) =>
            item.name.toLowerCase().includes(searchInput.toLowerCase()) ||
            item.subcategory
              .toLowerCase()
              .includes(searchInput.toLowerCase()) ||
            category.category.toLowerCase().includes(searchInput.toLowerCase())
        );

        // Skip if no items in category
        if (filteredItems.length === 0) return null;

        const subcategories = {};
        filteredItems.forEach((item) => {
          if (!subcategories[item.subcategory]) {
            subcategories[item.subcategory] = [];
          }
          subcategories[item.subcategory].push(item);
        });

        return (
          <section
            key={categoryIndex}
            id={category.category.replace(/\s+/g, "-").toLowerCase()}
            className="category-section"
          >
            <div className="category-container">
              <h2 className="category-heading">{category.category}</h2>
              <p className="category-description">{category.description}</p>
              {categoryImages[category.category]?.map((image, index) => (
                <img
                  key={index}
                  src={image || "/images/default.jpg"}
                  alt={category.category}
                  className={`category-image ${
                    expandedImage === category.category ? "expanded" : ""
                  }`}
                  onClick={() => toggleImageSize(category.category)}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              ))}
            </div>

            {Object.entries(subcategories).map(([subcategory, items]) => (
              <div key={subcategory} className="subcategory-group">
                <h3 className="subcategory-heading">{subcategory}</h3>
                {categoryImages[subcategory] &&
                  categoryImages[subcategory].map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={subcategory}
                      className={`subcategory-image ${
                        expandedImage === subcategory ? "expanded" : ""
                      }`}
                      onClick={() => toggleImageSize(subcategory)}
                      onError={(e) => (e.target.style.display = "none")}
                    />
                  ))}

                <div className="menu-items">
                  {items
                    .filter((item) => {
                      const itemPrice = parseFloat(item.price.replace("£", ""));
                      const min = minPrice
                        ? itemPrice >= parseFloat(minPrice)
                        : true;
                      const max = maxPrice
                        ? itemPrice <= parseFloat(maxPrice)
                        : true;

                      const dietaryFilter =
                        filters.length > 0
                          ? filters.every((filter) => {
                              if (filter.includes("Vegan"))
                                return item.dietary.includes("V");
                              if (filter.includes("Vegetarian"))
                                return item.dietary.includes("VG");
                              if (filter.includes("Gluten-Free"))
                                return item.dietary.includes("G");
                              return true;
                            })
                          : true;

                      const allergenFilter =
                        filters.length > 0
                          ? filters.every((filter) => {
                              if (
                                item.allergens === null ||
                                item.allergens === ""
                              )
                                return true;
                              if (
                                filter.includes("N") &&
                                item.allergens.includes("Nuts")
                              )
                                return false;
                              if (
                                filter.includes("D") &&
                                item.allergens.includes("Dairy")
                              )
                                return false;
                              if (
                                filter.includes("E") &&
                                item.allergens.includes("Eggs")
                              )
                                return false;
                              return true;
                            })
                          : true;

                      return min && max && dietaryFilter && allergenFilter;
                    })
                    .map((item) => (
                      <div
                        key={item.id}
                        className={`menu-item ${
                          item.available ? "" : "unavailable"
                        }`}
                        style={{
                          opacity: item.available ? "1" : "0.5",
                          textDecoration: item.available
                            ? "none"
                            : "line-through",
                        }}
                      >
                        <div className="menu-item-top">
                          <h4 className="menu-item-name">{item.name}</h4>
                          <p className="menu-item-description">
                            {item.description}
                          </p>
                          <p className="menu-item-calories-allergens">
                            {item.calories !== 0
                              ? `${item.calories} kcal`
                              : (() => {
                                  if (item.id <= 56 && item.id >= 42)
                                    return "100-250 kcal per serving";
                                  if (item.id <= 72 && item.id >= 57)
                                    return "150-350 kcal per serving";
                                  if (item.id <= 107 && item.id >= 84)
                                    return "0-200 kcal per serving";
                                  return "Calories not available";
                                })()}
                          </p>
                          {item.allergens && item.allergens !== "" && (
                            <p className="menu-item-calories-allergens">
                              Allergies: {item.allergens}
                            </p>
                          )}
                        </div>

                        <div className="menu-item-bottom">
                          {item.dietary && (
                            <p className="menu-item-dietary">{item.dietary}</p>
                          )}
                        </div>

                        {item.price && (
                          <p className="menu-item-price">{item.price}</p>
                        )}

                        {editingItem?.id === item.id && (
                          <div className="edit-form">
                            <input
                              type="text"
                              name="name"
                              value={editValues.name}
                              onChange={handleInputChange}
                            />
                            <textarea
                              name="description"
                              value={editValues.description}
                              onChange={handleInputChange}
                            />
                            <input
                              type="number"
                              name="price"
                              value={editValues.price}
                              onChange={handleInputChange}
                            />
                            <button className="save-button" onClick={saveEdit}>
                              Save
                            </button>
                          </div>
                        )}

                        <div className="button-container">
                          {userRole === "CUSTOMER" ? (
                            <button
                              className="add-basket-button"
                              onClick={() => addToBasketHandler(item)}
                            >
                              Add to Basket
                            </button>
                          ) : (
                            <>
                              <button
                                className="edit-button"
                                onClick={() =>
                                  handleEditClick(categoryIndex, item)
                                }
                              >
                                Edit
                              </button>
                              <button
                                className="toggle-availability-button"
                                onClick={() =>
                                  toggleAvailability(categoryIndex, item.id)
                                }
                              >
                                {item.available
                                  ? "Mark as Unavailable"
                                  : "Mark as Available"}
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
};

export default Menu;
