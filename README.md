# 🍕 Pedro's Pizzeria - Modern Pizza Restaurant Website

A modern, responsive pizza restaurant website built with React and Tailwind CSS. This full-featured web application provides an elegant user interface for browsing menus, viewing detailed item information, and managing a shopping cart with persistent storage.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.8-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.30.1-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

## ✨ Features

### 🏠 **Multi-Page Navigation**

- **Home Page**: Engaging hero section with featured items and value propositions
- **Menu Page**: Comprehensive pizza catalog with category filtering (All, Vegetarian, Meat Lovers, Gourmet)
- **Item Detail Page**: Detailed view with ingredients, nutrition facts, and customer reviews
- **About Page**: Company history timeline and customer testimonials
- **Contact Page**: Interactive contact form with location information

### 🛒 **Shopping Cart System**

- Real-time cart management with Context API
- Add/remove items with quantity controls
- Cart badge displaying item count
- Persistent cart storage using localStorage
- Sliding cart sidebar with checkout functionality
- Dynamic price calculation

### 🎨 **Modern UI/UX**

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Custom Tailwind CSS configuration
- Interactive hover effects
- Mobile-friendly hamburger menu
- Loading states and success notifications

### 📊 **Menu Management**

- 8+ pizza varieties with detailed information
- Each item includes:
  - High-quality images
  - Price and description
  - Ingredients list
  - Nutritional information (calories, protein, carbs, fat)
  - Customer ratings and reviews

## 🛠️ Tech Stack

### Core Technologies

- **React 18.3.1** - Modern UI library with hooks
- **React Router DOM 6.30.1** - Client-side routing
- **Tailwind CSS 4.1.8** - Utility-first CSS framework
- **React Icons 4.12.0** - Icon library

### State Management

- **React Context API** - Global cart state management
- **localStorage** - Cart persistence across sessions

### Development Tools

- **React Scripts 4.0.3** - Build tooling
- **PostCSS 8.5.4** - CSS processing
- **Autoprefixer 10.4.21** - CSS vendor prefixing

## 📁 Project Structure

```
Pizza-website/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── assets/              # Images and static resources
│   ├── components/          # Reusable React components
│   │   ├── Cart.js         # Shopping cart sidebar
│   │   ├── CartItem.js     # Individual cart item component
│   │   ├── FeaturedItems.js # Homepage featured pizzas
│   │   ├── Footer.js       # Site footer
│   │   ├── Hero.js         # Homepage hero section
│   │   ├── MenuItem.js     # Menu item card
│   │   ├── Navbar.js       # Navigation bar with cart
│   │   └── TimelineEvent.js # About page timeline
│   ├── context/
│   │   └── CartContext.js  # Cart state management
│   ├── helpers/
│   │   └── MenuList.js     # Pizza menu data
│   ├── pages/              # Page components
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Home.js
│   │   ├── ItemDetail.js
│   │   └── Menu.js
│   ├── styles/
│   │   ├── tailwind.css    # Tailwind imports
│   │   └── *.css          # Component-specific styles
│   ├── App.js             # Main app component
│   └── index.js           # React entry point
├── package.json
├── tailwind.config.js     # Custom Tailwind configuration
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/pizza-website.git
   cd pizza-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
```

Creates an optimized production build in the `build` folder.

## 🎯 Key Features Implementation

### Cart Context Implementation

The application uses React Context API for global state management:

- Centralized cart state accessible across all components
- Persistent storage with localStorage
- Automatic price and quantity calculations
- Add, remove, and update quantity operations

### Responsive Design

- Mobile-first approach with Tailwind CSS
- Breakpoint-based layouts (sm, md, lg, xl)
- Collapsible mobile navigation
- Touch-friendly UI elements

### Dynamic Routing

- React Router v6 implementation
- Dynamic item detail pages using URL parameters
- Smooth navigation transitions
- Back navigation support

## 📱 Pages Overview

### 1. Home Page (`/`)

- Hero section with call-to-action
- Featured pizza items
- Value propositions (Authentic Recipes, Fresh Ingredients, Fast Delivery)

### 2. Menu Page (`/menu`)

- Grid layout of all pizzas
- Category filtering system
- Quick add-to-cart functionality
- Link to detailed item view

### 3. Item Detail Page (`/menu/:id`)

- Large product image
- Detailed description
- Ingredients list
- Nutritional information
- Quantity selector
- Add to cart with feedback

### 4. About Page (`/about`)

- Company history
- Interactive timeline (1985-2023)
- Customer testimonials
- High-quality imagery

### 5. Contact Page (`/contact`)

- Contact form with validation
- Success notification
- Location information
- Contact details (phone, email, address)

## 🎨 Customization

### Tailwind Configuration

Custom theme extensions in `tailwind.config.js`:

- Brand colors (red-600, red-700, yellow-300)
- Custom animations (fadeIn, slideUp, slideRight)
- Extended color palette

### Adding New Menu Items

Edit `src/helpers/MenuList.js`:

```javascript
{
  id: 9,
  name: "Your Pizza Name",
  image: YourImage,
  price: 18.99,
  ingredients: ["Ingredient 1", "Ingredient 2"],
  description: "Your description",
  nutrition: {
    calories: 300,
    protein: "14g",
    carbs: "35g",
    fat: "12g"
  }
}
```

## 🔧 Available Scripts

### `npm start`

Runs the app in development mode with hot reloading

### `npm test`

Launches the test runner

### `npm run build`

Builds the app for production

### `npm run eject`

Ejects from Create React App (one-way operation)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Future Enhancements

- [ ] User authentication system
- [ ] Order history tracking
- [ ] Payment gateway integration
- [ ] Real-time order tracking
- [ ] Admin dashboard for menu management
- [ ] Customer reviews and ratings system
- [ ] Email notifications
- [ ] Multiple language support
- [ ] Dark mode toggle

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Bhumik**

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Create React App for the boilerplate
- React Icons for the icon library

---

**Made with ❤️ and React**
