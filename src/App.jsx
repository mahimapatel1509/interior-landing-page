import "./App.css";
import HomePage from "./pages/homePage";
import Footer from "./components/footer";
import { Route, Routes } from "react-router-dom";
import GalleryPage from "./pages/galleryPage";
import CaseStudyPage from "./pages/casestudyPage";
import NavWrap from "./components/navWrap";
import CategorySelector from "./components/categorySelector";
import ProductCategory from "./components/productCategory";
import Shop from "./components/shop";
import ProductDetails from "./components/ProductDetails";
import WishListProducts from "./components/WishListProducts";
import BlogHeroCarousel from "./components/blog/BlogHeroCarousel";
import Blogs from "./pages/BlogPage";
import FeaturedArticle from "./components/blog/FeaturedArticle";
import BlogCategory from "./components/blog/BlogCategory";
import BlogPage from "./pages/BlogPage";
import CartPage from "./pages/cartPage";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import { ToastContainer } from "react-toastify";
import BlogCardDetails from "./components/blog/BlogCardDetails";
import BlogCategoryDetails from "./components/blog/BlogCategoryDetails";
import Checkout from "./components/Checkout";


function App() {

  return (
    <>

   <NavWrap/>
   
  
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage/>}/>
          <Route path="/shop" element={<Shop/>}/>

          <Route path="/shop/:id" element={<ProductDetails/>}/>

          <Route path="/blog/card/:id" element={<BlogCardDetails/>}/>

           <Route path="/blog/category/:id" element={<BlogCategoryDetails/>}/>

          <Route path="/case-study/:id" element={<CaseStudyPage />} />
          <Route path="/wishlistproducts" element={<WishListProducts/>}/>
           <Route path="/blog" element={<BlogPage/>}/>
            <Route path="/cartpage" element={<CartPage/>}/>
            <Route path="/signup" element={<SignUp/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route
  path="/checkout"
  element={<Checkout />}
/>
        </Routes>
        <ToastContainer/>
          
       <Footer />
      
    </>
  );
}

export default App;
