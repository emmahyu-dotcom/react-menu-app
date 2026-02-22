import "./App.css";
import MenuApp from "./components/MenuApp";

function App(){
  let menuData = [
    {
      "menuName": "Dinner",
      "menuItems": [
        {
          "itemId": 1,
          "itemPrice": "12",
          "itemName": "Tempura Udon",
          "itemDescription": "Crispy tempura served over udon noodles."
        },
        {
          "itemId": 2,
          "itemPrice": "10",
          "itemName": "Grilled Teriyaki Chicken",
          "itemDescription": "Juicy grilled chicken glazed with teriyaki sauce."
        },
        {
          "itemId": 3,
          "itemPrice": "14",
          "itemName": "Tonkatsu",
          "itemDescription": "Crispy breaded pork cutlet served with rice and vegetables."
        },
      ]
    },
    {
      "menuName": "Dessert",
      "menuItems": [
        {
          "itemId": 45,
          "itemPrice": "10",
          "itemName": "Taiyaki",
          "itemDescription": "Fish-shaped cake filled with sweet red bean paste."
        },
        {
          "itemId": 47,
          "itemPrice": "8",
          "itemName": "Wagashi",
          "itemDescription": "Traditional Japanese sweets often enjoyed with tea."
        },
        {
          "itemId": 49,
          "itemPrice": "5",
          "itemName": "Mochi Ice Cream",
          "itemDescription": "Chewy mochi filled with creamy ice cream in various flavors."
        },
        {
          "itemId": 50,
          "itemPrice": "5",
          "itemName": "Crepe",
          "itemDescription": "Thin, delicate crepe filled with sweet or savory ingredients."
        },
      ],
    },
  ];

  return (
    <div className="App">
      <MenuApp data={menuData} />
    </div>
  );
}

export default App;