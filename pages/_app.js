import "@/styles/globals.css";
import '../styles/Navbar.css'; 
//import '../styles/cart.css';
import "../styles/productDetails.css";
import { CartProvider } from "@/context/CartContext";

export default function App({ Component, pageProps }) {
  return (
    <CartProvider>
      <Component {...pageProps} />
    </CartProvider>
  );
}
