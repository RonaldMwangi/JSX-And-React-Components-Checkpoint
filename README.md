# 🛍️ Product Card App (Vite + React + Tailwind)

This project is a simple React application built using **Vite** and styled with **Tailwind CSS**. It demonstrates the use of **components**, **JSX**, and **conditional rendering** to display a product card.

---

## 🚀 Features

- ⚡ Built with Vite (fast development environment)
- 🎨 Styled using Tailwind CSS
- 🧩 Component-based architecture
- 📦 Centralized product data
- 🔁 Conditional rendering (dynamic greeting + image)

---

## 📁 Project Structure

---

src/
│
├── components/
│ ├── Name.jsx
│ ├── Price.jsx
│ ├── Description.jsx
│ └── Image.jsx
│
├── product.jsx
├── App.jsx
├── main.jsx
└── index.css

## 📦 Product Data

The product information is stored in:

It includes:
- Product name
- Price
- Description
- Image URL

---

## 🧩 Components

The app is divided into reusable components:

- **Name.jsx** → Displays product name  
- **Price.jsx** → Displays product price  
- **Description.jsx** → Displays product description  
- **Image.jsx** → Displays product image  

Each component imports the product data and renders specific details.

---

## 🧠 Main App

The `App.jsx` file:

- Combines all components into a styled product card
- Displays a greeting message:
  - `"Hello, Alex"` (if name is provided)
  - `"Hello, there!"` (if no name)
- Shows a profile image only if a name exists

---

## 🎨 Styling

- Tailwind CSS is used for all styling
- Responsive and modern UI design
- Hover effects and smooth transitions

---

## ⚙️ Installation & Setup

### 1. Create the project
```bash

npm create vite@latest product-card
cd product-card
npm install




### 2. Configure Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

### 3. Run the App`
```
npm run dev