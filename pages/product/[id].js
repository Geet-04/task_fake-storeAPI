import Navbar from '@/components/Navbar';
import React from 'react'
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from 'lucide-react';

export async function getServerSideProps(context) {
  const { id } = context.params;
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await res.json();
  return { props: { product } };
}


const ProductDetails = ({product}) => {
   const { addToCart } = useCart();

   return (
    <>
    <Navbar/>
      <main className="product-page">
        <h1>{product.title}</h1>
        <div className="product-container">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
          <div className="product-info">
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Description:</strong> {product.description}</p>
            <button className="addCartBtn" onClick={() => addToCart(product)}>
              <ShoppingCart size={24} strokeWidth={2} color="white" /> Add to Cart
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

export default ProductDetails
