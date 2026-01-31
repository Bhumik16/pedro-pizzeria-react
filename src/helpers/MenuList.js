import Pepperoni from "../assets/pepperoni.jpg";
import Margherita from "../assets/margherita.jpg";
import PedroSpecial from "../assets/pedrotechspecial.jpg";
import Vegan from "../assets/vegan.jpg";
import Pineapple from "../assets/pineapple.jpg";
import Expensive from "../assets/expensive.jpg";
import Spicy from "../assets/spicy.jpg";
import Mediterranean from "../assets/Mediterranean.jpeg";

export const menuItems = [
  {
    id: 1,
    name: "Pepperoni Pizza",
    image: Pepperoni,
    price: 15.99,
    ingredients: [
      "Pepperoni",
      "Mozzarella",
      "Tomato Sauce",
      "Fresh Basil",
    ],
    description:
      "A classic favorite with spicy pepperoni, melted mozzarella, and our signature tomato sauce on a perfectly baked crust.",
    nutrition: {
      calories: 285,
      protein: "12g",
      carbs: "36g",
      fat: "10g",
    },
  },
  {
    id: 2,
    name: "Margherita Pizza",
    image: Margherita,
    price: 11.99,
    ingredients: [
      "Fresh Mozzarella",
      "Tomato Sauce",
      "Fresh Basil",
      "Olive Oil",
    ],
    description:
      "A traditional Italian pizza featuring fresh mozzarella, vibrant tomato sauce, and aromatic basil leaves.",
    nutrition: {
      calories: 250,
      protein: "10g",
      carbs: "33g",
      fat: "8g",
    },
  },
  {
    id: 3,
    name: "Pedro Special Pizza",
    image: PedroSpecial,
    price: 19.99,
    ingredients: [
      "Pepperoni",
      "Sausage",
      "Bell Peppers",
      "Onions",
      "Mushrooms",
      "Extra Cheese",
    ],
    description:
      "Our signature pizza loaded with premium toppings: pepperoni, sausage, bell peppers, onions, and mushrooms, finished with extra cheese.",
    nutrition: {
      calories: 320,
      protein: "15g",
      carbs: "38g",
      fat: "14g",
    },
  },
  {
    id: 4,
    name: "Vegan Pizza",
    image: Vegan,
    price: 17.99,
    ingredients: [
      "Vegan Cheese",
      "Bell Peppers",
      "Mushrooms",
      "Olives",
      "Arugula",
      "Tomato Sauce",
    ],
    description:
      "A delicious plant-based option with vegan cheese, fresh vegetables, and our special tomato sauce.",
    nutrition: {
      calories: 240,
      protein: "8g",
      carbs: "35g",
      fat: "7g",
    },
  },
  {
    id: 5,
    name: "Pineapple Pizza",
    image: Pineapple,
    price: 16.99,
    ingredients: ["Ham", "Pineapple", "Mozzarella", "Tomato Sauce"],
    description:
      "A sweet and savory combination of juicy pineapple chunks, ham, and melted mozzarella.",
    nutrition: {
      calories: 275,
      protein: "11g",
      carbs: "38g",
      fat: "9g",
    },
  },
  {
    id: 6,
    name: "Gourmet Special Pizza",
    image: Expensive,
    price: 24.99,
    ingredients: [
      "Prosciutto",
      "Arugula",
      "Parmesan",
      "Truffle Oil",
      "Mozzarella",
      "Tomato Sauce",
    ],
    description:
      "A premium pizza featuring prosciutto, fresh arugula, shaved parmesan, and a drizzle of truffle oil for a sophisticated flavor profile.",
    nutrition: {
      calories: 300,
      protein: "14g",
      carbs: "32g",
      fat: "13g",
    },
  },
  {
  id: 7,
  name: "Spicy Fiesta Pizza",
  image: Spicy,
  price: 18.49,
  ingredients: [
    "Jalapeños",
    "Pepperoni",
    "Red Onions",
    "Chili Flakes",
    "Mozzarella",
    "Tomato Sauce",
  ],
  description:
    "A fiery blend of pepperoni, jalapeños, and chili flakes balanced with red onions and mozzarella, perfect for spice lovers.",
  nutrition: {
    calories: 320,
    protein: "16g",
    carbs: "34g",
    fat: "15g",
  },
},
{
  id: 8,
  name: "Mediterranean Delight Pizza",
  image: Mediterranean,
  price: 20.99,
  ingredients: [
    "Feta Cheese",
    "Black Olives",
    "Sun-Dried Tomatoes",
    "Spinach",
    "Red Peppers",
    "Olive Oil Base",
  ],
  description:
    "A refreshing Mediterranean-inspired pizza topped with feta, sun-dried tomatoes, black olives, and a light olive oil base.",
  nutrition: {
    calories: 290,
    protein: "12g",
    carbs: "30g",
    fat: "12g",
  },
},

];

export const featuredPizzas = [
  menuItems[0], // Pepperoni
  menuItems[1], // Margherita
  menuItems[2], // Pedro Special
  menuItems[4], // Pineapple
];
