import React, { useState, useContext } from "react";
import { BasketContext } from "../../BasketContext";

const initialMenu = [
  {
    category: "Nibbles",
    description: "To kick off your meal",
    items: [
      { id: 1, name: "Guacamole", description: "Avocados, lime and coriander. Served with crunchy tortilla chips", dietary: "V VG", price: "£6.75", available: true },
      { id: 2, name: "Smoky Sonoran Hummus", description: "A Mexican hummus with roasted vegetables and herbs", dietary: "V VG", price: "£5.95", available: true },
      { id: 3, name: "Mexico City Nachos", description: "With Trealy Farm chorizo, black beans, crema, guacamole, pink pickled onions, cheese sauce, fresh tomato salsa and jalapeño", price: "£10.95", available: true },
      { id: 4, name: "Veggie Nachos", description: "With black beans, crema, guacamole, pink pickled onions, cheese sauce, fresh tomato salsa and jalapeño", dietary: "V VGO", price: "£9.95", available: true }
    ]
  },
  {
    category: "Small Plates",
    description: "Order two or three per person.",
    items: [
      { id: 5, name: "Beef Gringa", description: "Slow-cooked British grass-fed beef with grilled cheese and salsa fresca, in two soft corn tortillas", price: "£7.95", available: true },
      { id: 6, name: "Free Range Pork Pibil", description: "Slow-cooked in citrus and spices, with pink pickled onions, in two soft corn tortillas", price: "£7.50", available: true },
      { id: 7, name: "Sustainable Battered Fish", description: "MSC certified pollock with dressed slaw, chipotle mayo and pickled cucumber, in two soft flour tortillas", price: "£7.95", available: true }
    ]
  },
  {
    category: "Bigger Plates",
    description: "For when you just don’t want to share.",
    items: [
      { id: 8, name: "Slow-Cooked Beef", description: "British, grass-fed, regeneratively-raised beef with chipotle, ancho, herbs and spices", price: "£15.95", available: true },
      { id: 9, name: "Free Range Chicken", description: "With ancho rub", price: "£15.95", available: true },
      { id: 10, name: "Ancho Mushroom", description: "With smoky caramelised garlic mojo de ajo", dietary: "V VGO", price: "£14.95", available: true }
    ]
  },
  {
    category: "Sides",
    description: "To enjoy alongside your meal.",
    items: [
      { id: 11, name: "Frijoles Chorizo", description: "Creamy black beans with Mexican-style chorizo", price: "£4.95", available: true },
      { id: 12, name: "Frijoles Crema", description: "Creamy black beans with crumbled cheese and crema", dietary: "V VGO", price: "£4.50", available: true },
      { id: 13, name: "Sweet Potato 'Bravas'", description: "Crispy sweet potatoes with jalapeño allioli and smoky hibiscus dip", dietary: "V", price: "£6.50", available: true },
      { id: 14, name: "Sweet Potato", description: "Crispy fried chunks tossed in smoky caramelised garlic mojo de ajo", dietary: "V VG", price: "£5.50", available: true },
      { id: 15, name: "Grilled Tenderstem Broccoli", description: "Tossed in garlic herb oil, with toasted nuts and seeds", dietary: "N VG", price: "£5.75", available: true },
      { id: 16, name: "Avocado & Cos Salad", description: "With mixed beans and herbs, sprinkled with toasted nuts and seeds", dietary: "N V VG", price: "£5.50", available: true }
    ]
  },
  {
    category: "Desserts",
    description: "Mexican-inspired sweets to finish. One spoon or more?",
    items: [
      { id: 17, name: "Tres Leches Tiramisu", description: "Cream, espresso, and Cazcabel coffee liqueur soaked sponge, topped with whipped cream", dietary: "V", price: "£6.95", available: true },
      { id: 18, name: "Chocolate & Pecan Brownie", description: "With salted caramel ice cream and dulce de leche sauce", dietary: "N V", price: "£6.95", available: true },
      { id: 19, name: "Churros", description: "Crisp Mexican doughnuts with a rich chocolate sauce or dulce de leche caramel", dietary: "V VGO", price: "£6.75", available: true },
      { id: 20, name: "Ice Cream Sundae", description: "Chocolate, salted caramel and vanilla ice cream with chocolate sauce, dulce de leche, brownie and honeycomb chunks", dietary: "N V", price: "£6.95", available: true }
    ]
  },
  {
      category: "Drinks",
      description: "Refreshing beverages to complement your meal.",
      items: [
        { id: 21, name: "Corona Extra", description: "Smooth, light and refreshing lager with a fresh malt and hop aroma. 4.5%", price: "£5.75", available: true },
        { id: 22, name: "Pacifico Clara", description: "Crisp, clean pilsner-style beer with light hop and grain flavours. 4.5%", price: "£5.85", available: true },
        { id: 23, name: "Modelo Especial", description: "Slightly sweet, with hops and a crisp, thirst-quenching finish. 4.5%", price: "£5.95", available: true },
        { id: 24, name: "Trebbiano, Nespoli", description: "Crisp and refreshing with lemon, citrus and a delicate perfume", price: "£25.95", available: true },
        { id: 25, name: "Sauvignon Blanc, Nettlebed", description: "Elderflower aromas and flavours of ripe peach and gooseberry", price: "£32.95", available: true },
        { id: 26, name: "Classic Margarita", description: "Freshly shaken 100% agave tequila, lime and agave syrup. On the rocks or straight up", price: "£8.95", available: true },
        { id: 27, name: "Mojito", description: "A refreshing, tall medley of white rum, mint, lime and apple", price: "£9.50", available: true }
      ]
    }
];

const Menu = () => {
  const [menu, setMenu] = useState(initialMenu);
  const [editingItem, setEditingItem] = useState(null);
  const [editValues, setEditValues] = useState({});
  const { addToBasket } = useContext(BasketContext);

  
  const toggleAvailability = (categoryIndex, itemId) => {
    const updatedMenu = menu.map((category, index) => {
      if (index === categoryIndex) {
        return {
          ...category,
          items: category.items.map(item =>
            item.id === itemId ? { ...item, available: !item.available } : item
          )
        };
      }
      return category;
    });
    setMenu(updatedMenu);
  };

  // handle the editing
  const handleEditClick = (categoryIndex, item) => {
    setEditingItem({ categoryIndex, id: item.id });
    setEditValues({ name: item.name, description: item.description, price: item.price });
  };

  // save edited item
  const saveEdit = () => {
    const updatedMenu = menu.map((category, index) => {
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

    setMenu(updatedMenu);
    setEditingItem(null);
  };

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px", textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>Menu Management</h1>

      {menu.map((category, categoryIndex) => (
        <section key={categoryIndex} style={{ marginBottom: "40px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "black", textTransform: "uppercase", marginTop: "20px" }}>
            {category.category}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px", justifyContent: "center" }}>
            {category.items.map(item => (
              <div key={item.id} style={{
                backgroundColor: "#fff",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                borderRadius: "10px",
                transition: "0.3s",
                opacity: item.available ? "1" : "0.5",
                textDecoration: item.available ? "none" : "line-through"
              }}>
       
                {editingItem && editingItem.id === item.id ? (
                  <>
                    <input
                      type="text"
                      value={editValues.name}
                      onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                      style={{ width: "80%", padding: "5px", marginBottom: "5px" }}
                    />
                    <textarea
                      value={editValues.description}
                      onChange={(e) => setEditValues({ ...editValues, description: e.target.value })}
                      style={{ width: "80%", padding: "5px", marginBottom: "5px" }}
                    />
                    <input
                      type="text"
                      value={editValues.price}
                      onChange={(e) => setEditValues({ ...editValues, price: e.target.value })}
                      style={{ width: "80%", padding: "5px", marginBottom: "10px" }}
                    />
                    <br />
                    <button onClick={saveEdit} style={{
                      padding: "8px 12px",
                      backgroundColor: "blue",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginRight: "5px"
                    }}>
                      Save
                    </button>
                    <button onClick={() => setEditingItem(null)} style={{
                      padding: "8px 12px",
                      backgroundColor: "gray",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>{item.name}</h3>
                    <p style={{ color: "#666" }}>{item.description}</p>
                    <p style={{ fontSize: "16px", fontWeight: "normal", color: "#666", marginTop: "10px" }}>{item.price}</p>

                    {/* Add to Basket Button */}
                    <button 
                    onClick={() => {
                      console.log("📌 Clicked Item:", item);  // 🔍 Debug the selected item
                      addToBasket(item);
                    }}
                    style={{
                      marginTop: "10px",
                      padding: "8px 12px",
                      backgroundColor: "green",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "14px"
                    }}
                  >
                    Add to Basket
                  </button>

                    {/* Toggle Availability Button */}
                    <button onClick={() => toggleAvailability(categoryIndex, item.id)} style={{
                      marginTop: "10px",
                      padding: "8px 12px",
                      backgroundColor: item.available ? "red" : "green",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "14px",
                      marginRight: "5px"
                    }}>
                      {item.available ? "Mark as Unavailable" : "Mark as Available"}
                    </button>

                    {/* Edit Button */}
                    <button onClick={() => handleEditClick(categoryIndex, item)} style={{
                      padding: "8px 12px",
                      backgroundColor: "blue",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "14px"
                    }}>
                      Edit
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Menu;

