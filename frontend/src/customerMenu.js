import React, { useEffect, useState} from "react";
import "./Menu.css";

function fetchMenuItems() {
  const [nibbles, setNibbles] = useState([]); //state to store menu items
  const [smallPlates, setSmallPlates] = useState([]); //state to store menu items
  const [biggerPlates, setBiggerPlates] = useState([]); //state to store menu items
  

  useEffect(() => {
    try {
      const data = fetch('http://localhost:8080/api/menu').response.json();
      setNibbles(data.filter(item => item.type === 'nibbles'));
      setSmallPlates(data.filter(item => item.type === 'small plates'));
      setBiggerPlates(data.filter(item => item.type === 'bigger plates'));
    } catch (error){
      console.error('Error fetching items', error);
    }
  }, []);
}

//data
const menuData = [
  {
    category: "Nibbles",
    description: "To kick off your meal",
    items: [
      { name: "Guacamole", description: "Avocados, lime, and coriander. Served with crunchy tortilla chips", dietary: "V VG", price: "£6.75" },
      { name: "Smoky Sonoran Hummus", description: "A Mexican hummus, made with roasted vegetables, chickpeas, guajillo and herbs, drizzled with chilli oil.", dietary: "V VG", price: "£5.95" },
      { name: "Mexico City Nachos", description: "With Trealy Farm chorizo, black beans, crema, guacamole, pink pickled onions, cheese sauce, fresh tomato salsa, and jalapeño", price: "£10.95" },
      { name: "Veggie Nachos", description: "With black beans, crema, guacamole, pink pickled onions, cheese sauce, fresh tomato salsa, and jalapeño", dietary: "V VGO", price: "£9.95" }
    ]
  },
  {
    category: "Small Plates",
    description: "Order two or three per person.",
    items: [
      { name: "Beef Gringa", description: "Slow-cooked British grass-fed beef with grilled cheese and salsa fresca, in two soft corn tortillas", price: "£7.95" },
      { name: "Free Range Pork Pibil", description: "Slow-cooked in citrus and spices, with pink pickled onions, in two soft corn tortillas", price: "£7.50" },
      { name: "Sustainable Battered Fish", description: "MSC certified pollock with dressed slaw, chipotle mayo, and pickled cucumber, in two soft flour tortillas", price: "£7.95" }
    ]
  },
  {
    category: "Bigger Plates",
    description: "For when you just don’t want to share",
    items: [
      { name: "Slow-Cooked Beef", description: "British, grass-fed, regeneratively-raised beef with chipotle, ancho, herbs, and spices", price: "£15.95" },
      { name: "Free Range Chicken", description: "With ancho rub", price: "£15.95" },
      { name: "Ancho Mushroom", description: "With smoky caramelized garlic mojo de ajo", dietary: "V VGO", price: "£14.95" }
    ]
  }
];

// page format
const Menu = () => { 
  return (
    <div className='menu-container'>
      {menuData.map((category, index) => (
        <section key={index} className="category-section">
          <h2 className="category-heading">
            {category.category}
          </h2>
          <p className="category-description">
            {category.description}
          </p>

          <div className="menu-items">
            {category.items.map((item, i) => (
              <div key={i} className="menu-item">
                <h3 className="menu-item-name">{item.name}</h3>
                <p className="menu-item-description">{item.description}</p>
                {item.dietary && (
                  <p className="menu-item-description">Dietary: {item.dietary}</p>
                )}
                <p className="menu-item-price">{item.price}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Menu;