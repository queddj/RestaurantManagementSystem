import React, { useEffect, useState } from "react";
import { BasketContext } from "./BasketContext";
import "./Menu.css";

const customerMenu = () => {
  const [menuData, setMenuData] = useState([]);
  const { addToBasket } = useContext(BasketContext);

  const fetchMenuItems = async () => {
    try {
      const categoryDB = await fetch(
        "http://localhost:8080/api/menu-categories"
      );
      const categories = await categoryDB.json();

      const subCategoryDB = await fetch(
        "http://localhost:8080/api/menu-sub-categories"
      );
      const subCategories = await subCategoryDB.json();

      const itemDB = await fetch("http://localhost:8080/api/menu");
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
            console.log(
              "Item subcategoryID:",
              item.subcategory
                ? item.subcategory.subcategoryID
                : "No subcategory"
            );

            const subcategoryName =
              subCategories.find(
                (sub) => sub.subcategoryID === item.subcategory?.subcategoryID
              )?.subcategoryName || "";

            console.log(
              `Resolved subcategory for ${item.name}:`,
              subcategoryName
            );

            return {
              id: item.menuID,
              name: item.name,
              description: item.description,
              price: `£${item.price.toFixed(2)}`,
              dietary: item.vegan ? "V VG" : item.vegetarian ? "V" : "",
              subcategory: subcategoryName, // add subcategory name here
            };
          }),
        };
      });

      setMenuData(categorisedMenu);
    } catch (error) {
      console.error("Error fetching items", error);
    }

    // useEffect(() => {
    //   try {
    //     const data = fetch('http://localhost:8080/api/menu').response.json();
    //     setNibbles(data.filter(item => item.type === 'nibbles'));
    //     setSmallPlates(data.filter(item => item.type === 'small plates'));
    //     setBiggerPlates(data.filter(item => item.type === 'bigger plates'));

    //   } catch (error){
    //     console.error('Error fetching items', error);
    //   }
    // }, []);
  };

  useEffect(() => {
    const getMenuData = async () => {
      await fetchMenuItems();
    };
    getMenuData();
  }, []);

  //data
  // const menuData = [
  //   {
  //     category: "Nibbles",
  //     description: "To kick off your meal",
  //     items: [
  //       { name: "Guacamole", description: "Avocados, lime, and coriander. Served with crunchy tortilla chips", dietary: "V VG", price: "£6.75" },
  //       { name: "Smoky Sonoran Hummus", description: "A Mexican hummus, made with roasted vegetables, chickpeas, guajillo and herbs, drizzled with chilli oil.", dietary: "V VG", price: "£5.95" },
  //       { name: "Mexico City Nachos", description: "With Trealy Farm chorizo, black beans, crema, guacamole, pink pickled onions, cheese sauce, fresh tomato salsa, and jalapeño", price: "£10.95" },
  //       { name: "Veggie Nachos", description: "With black beans, crema, guacamole, pink pickled onions, cheese sauce, fresh tomato salsa, and jalapeño", dietary: "V VGO", price: "£9.95" }
  //     ]
  //   },
  //   {
  //     category: "Small Plates",
  //     description: "Order two or three per person.",
  //     items: [
  //       { name: "Beef Gringa", description: "Slow-cooked British grass-fed beef with grilled cheese and salsa fresca, in two soft corn tortillas", price: "£7.95" },
  //       { name: "Free Range Pork Pibil", description: "Slow-cooked in citrus and spices, with pink pickled onions, in two soft corn tortillas", price: "£7.50" },
  //       { name: "Sustainable Battered Fish", description: "MSC certified pollock with dressed slaw, chipotle mayo, and pickled cucumber, in two soft flour tortillas", price: "£7.95" }
  //     ]
  //   },
  //   {
  //     category: "Bigger Plates",
  //     description: "For when you just don’t want to share",
  //     items: [
  //       { name: "Slow-Cooked Beef", description: "British, grass-fed, regeneratively-raised beef with chipotle, ancho, herbs, and spices", price: "£15.95" },
  //       { name: "Free Range Chicken", description: "With ancho rub", price: "£15.95" },
  //       { name: "Ancho Mushroom", description: "With smoky caramelized garlic mojo de ajo", dietary: "V VGO", price: "£14.95" }
  //     ]
  //   }
  // ];

  // return (
  //   <div className='menu-container'>
  //     {menuData.map((category, categoryIndex) => (
  //       <section key={categoryIndex} className="category-section">
  //         <h2 className="category-heading">
  //           {category.category}
  //         </h2>
  //         <p className="category-description">
  //           {category.description}
  //         </p>

  //         <div className="menu-items">
  //           {category.items.map((item) => (
  //             <div key={item.id} className="menu-item">
  //               <h3 className="menu-item-name">{item.name}</h3>
  //               <p className="menu-item-description">{item.description}</p>
  //               {item.dietary && (
  //                 <p className="menu-item-description">Dietary: {item.dietary}</p>
  //               )}
  //               <p className="menu-item-subcategory">Subcategory: {item.subcategory}</p> {/* Render subcategory */}
  //               <p className="menu-item-price">{item.price}</p>
  //             </div>
  //           ))}
  //         </div>
  //       </section>
  //     ))}
  //   </div>
  // );

  return (
    <div className="menu-container">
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

            {/* <div className="menu-items"> */}
            {Object.entries(subcategories).map(([subcategory, items]) => (
              <div key={subcategory} className="subcategory-group">
                <h3 className="subcategory-heading">{subcategory}</h3>
                <div className="menu-items">
                  {items.map((item) => (
                    <div key={item.id} className="menu-item">
                      <h4 className="menu-item-name">{item.name}</h4>
                      <p className="menu-item-description">
                        {item.description}
                      </p>
                      {item.price && (
                        <p className="menu-item-price">{item.price}</p>
                      )}
                      {item.dietary && (
                        <p className="menu-item-dietary">{item.dietary}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {/*</div>*/}
          </section>
        );
      })}
    </div>
  );
};

export default customerMenu;
