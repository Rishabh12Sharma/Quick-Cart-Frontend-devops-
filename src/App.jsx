import "./App.css";
import Navbar from "./components/NavbarComponent";
import Login from "./components/Login";
import { CartProvider } from "./context/CartContext";
import About from "./components/About";
import CartPage from "./components/CartPage";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";
import Signup from "./components/Signup";
import Checkout from "./components/Checkout";
import Profile from "./components/Profile";
import UserOrders from "./components/UserOrders";
import SearchResults from "./components/SearchResults";


function App() {
  return (
    
    <div id="root">
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />  
          <Route path="/orders/user/:userId" element={<UserOrders />} />
          <Route path="/products/search" element={<SearchResults />} />
          <Route path="*" element={<h1>404 - Not Found</h1>} />
        </Routes>
      </div>
      <Footer />
    </div>
    
  );
}

export default App;
