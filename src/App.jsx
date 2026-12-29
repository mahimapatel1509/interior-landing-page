import "./App.css";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import GalleryPage from "./pages/GalleryPage";
import CaseStudyPage from "./pages/CaseStudyPage";
import NavWrap from "./components/NavWrap";
import Shop from "./components/Shop";
import ProductDetails from "./components/ProductDetails";
import WishListProducts from "./components/WishListProducts";
import BlogPage from "./pages/BlogPage";
import CartPage from "./pages/CartPage";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import { ToastContainer } from "react-toastify";
import BlogCardDetails from "./components/blog/BlogCardDetails";
import BlogCategoryDetails from "./components/blog/BlogCategoryDetails";
import Checkout from "./components/Checkout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <NavWrap />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/shop" element={<Shop />} />

        <Route path="/shop/:id" element={<ProductDetails />} />

        <Route path="/blog/card/:id" element={<BlogCardDetails />} />

        <Route path="/blog/category/:id" element={<BlogCategoryDetails />} />

        <Route path="/case-study/:id" element={<CaseStudyPage />} />
      
        <Route path="/blog" element={<BlogPage />} />
        
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
       

  {/* Protected Routes */}

  <Route element={<ProtectedRoute/>}>
  <Route path="/wishlistproducts" element={<WishListProducts/>}/>
  <Route path="/checkout" element={<Checkout />} />
 <Route path="/cartpage" element={<CartPage />} />
  </Route>

      </Routes>
      <ToastContainer />

      <Footer />
    </>
  );
}

export default App;
