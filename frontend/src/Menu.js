import React from "react";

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

const Menu = () => {
  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px", textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      {menuData.map((category, index) => (
        <section key={index} style={{ marginBottom: "40px" }}>
          <h2 style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "black", 
            textTransform: "uppercase"
          }}>
            {category.category}
          </h2>
          <p style={{ color: "#555", fontStyle: "italic", marginBottom: "20px" }}>
            {category.description}
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
            justifyContent: "center"
          }}>
            {category.items.map((item, i) => (
              <div key={i} style={{
                backgroundColor: "#fff",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                borderRadius: "10px",
                transition: "0.3s"
              }}>
                <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>{item.name}</h3>
                <p style={{ color: "#666" }}>{item.description}</p>
                {item.dietary && (
                  <p style={{ fontSize: "14px", color: "#777", marginTop: "5px" }}>Dietary: {item.dietary}</p>
                )}
                <p style={{ fontSize: "16px", fontWeight: "normal", color: "#666", marginTop: "10px" }}>{item.price}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Menu;
