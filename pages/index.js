import Link from 'next/link';
import React from 'react'
import Navbar from '../components/Navbar';

export async function getServerSideProps() {
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();
  console.log("Fetched products:", products.length);
  return { props: { products } };
}

const Home = ({products}) => {
  return (
    <>
      <Navbar />
      <main>
        <h1>Product Listing Page</h1>
        <div className="grid">
          {products.map((p) => (
            <div key={p.id} className="card">
              <img src={p.image} alt={p.title} />
              <h2>{p.title}</h2>
              <p>${p.price}</p>
              <Link href={`/product/${p.id}`} className="details-btn">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

export default Home
