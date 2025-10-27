import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  const { cart } = useCart(); // Access cart data from context

  return (
    <nav className="navbar">
      <div className="logo">
        <Link href="/">
            <ShoppingCart size={24} strokeWidth={2} color="white" />
            <span>MyShop</span>
        </Link>
      </div>

      <ul className="nav-links">
        <li><Link href="/">Home</Link></li>
         <li>
          <Link href="/cart">
            <ShoppingCart size={24} strokeWidth={2} color="white" />{cart.length > 0 && <span className="cart-count">({cart.length})</span>}
          </Link>
        </li>
        <li><Link href="/about">About</Link></li>
      </ul>
    </nav>
  );
}
