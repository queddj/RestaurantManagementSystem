import React, { useEffect, useState} from "react";
import { BasketContext } from "../../BasketContext";
import "./Menu.css";

const Menu = () => { 
  const [menuData, setMenuData] = useState([]);
  //const { addToBasket } = useContext(BasketContext);
  const [editingItem, setEditingItem] = useState(null);
  const [editValues, setEditValues] = useState({});

  const fetchMenuItems = async () => {
    try{
      const categoryDB = await fetch('http://localhost:8080/api/menu-categories');
      const categories = await categoryDB.json();

      const subCategoryDB = await fetch('http://localhost:8080/api/menu-sub-categories');
      const subCategories = await subCategoryDB.json();

      const itemDB = await fetch('http://localhost:8080/api/menu');
      const items = await itemDB.json();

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

        return {
          category: category.categoryName,
          description: category.description,
          items: filteredItems.map((item) => {
            //console.log("Subcategories Data:", subCategories);
            console.log("Item subcategoryID:", item.subcategory ? item.subcategory.subcategoryID: "No subcategory");

            const subcategoryName = subCategories.find(
              (sub) => sub.subcategoryID === item.subcategory?.subcategoryID
            )?.subcategoryName || "";

            console.log(`Resolved subcategory for ${item.name}:`, subcategoryName)
  
            return {
              id: item.menuID,
              name: item.name,
              description: item.description,
              price: `£${item.price.toFixed(2)}`,
              dietary: item.vegan ? "V VG" : item.vegetarian ? "V" : " ",
              subcategory: subcategoryName, // add subcategory name here
            };
          }),
        };
      });

      setMenuData(categorisedMenu);
    }catch(error){
      console.error('Error fetching items', error);
    }
  }

  const handleEditClick = (categoryIndex, item) => {
    setEditingItem({ categoryIndex, id: item.id });
    setEditValues({ name: item.name, description: item.description, price: item.price });
  };

  const saveEdit = () => {
    const updatedMenu = menuData.map((category, index) => {
      if (index === editingItem.categoryIndex) {
        return {
          ...category,
          items: category.items.map(item =>
            item.id === editingItem.id
              ? { ...item, ...editValues }
              : item
          )
        };
      }
      return category;
    });

    setMenuData(updatedMenu);
    setEditingItem(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditValues(prevValues => ({ ...prevValues, [name]: value }));
  };

  const addToBasketHandler = (item) => {
    addToBasket(item);
  };

  useEffect(() => {
    const getMenuData = async () => {
      await fetchMenuItems();
    }
    getMenuData();
}, []);

return (
  <div className='menu-container'>
    {menuData.map((category, categoryIndex) => {
      // Group items by subcategory
      const subcategories = {};
      category.items.forEach((item) => {
        // console.log("Item being processed:", item); // Debugging
        console.log("Subcategory:", item.subcategory); // Check if subcategory exists


        if (!subcategories[item.subcategory]) {
          subcategories[item.subcategory] = [];
        }
        subcategories[item.subcategory].push(item);
      });

      return (
        <section key={categoryIndex} className="category-section">
          <h2 className="category-heading">{category.category}</h2>
          <p className="category-description">{category.description}</p>

            {Object.entries(subcategories).map(([subcategory, items]) => (
              <div key={subcategory} className="subcategory-group">
                <h3 className="subcategory-heading">{subcategory}</h3>
                  <div className="menu-items">
                    {items.map((item) => (
                      <div key={item.id} className="menu-item">
                        <h4 className="menu-item-name">{item.name}</h4>
                        <p className="menu-item-description">{item.description}</p>
                        {item.dietary && (
                          <p className="menu-item-dietary">{item.dietary}</p>
                        )}
                        {item.price && (
                      <p className="menu-item-price">{item.price}</p>)}

                      {/* editing mode? */}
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
                          <button className="save-button" onClick={saveEdit}>Save</button>
                        </div>
                      )}

                      <div className="button-container">
                      <button className="edit-button" onClick={() => handleEditClick(categoryIndex, item)}>
                        Edit
                      </button>

                      <button className="add-basket-button" onClick={() => addToBasketHandler(item)}>
                        Add to Basket
                      </button>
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