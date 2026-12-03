import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ThemeContext from "./context/themeContext.jsx";
import WishlistProvider from "./context/WishlistContext.jsx";
import CartProvider from "./context/CartContext.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Authentication from "./context/Authentication.jsx";


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  
  <Authentication>
    <CartProvider>
      <ThemeContext>
        <WishlistProvider>
          <ScrollToTop/>
          <App />
        </WishlistProvider>
      </ThemeContext>
    </CartProvider>
</Authentication>

  </BrowserRouter>,
);
