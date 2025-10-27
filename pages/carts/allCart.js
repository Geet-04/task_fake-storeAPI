import Link from "next/link";

export async function getServerSideProps() {
  const res = await fetch("https://fakestoreapi.com/carts");
  const carts = await res.json();
  return { props: { carts } };
}

export default function AllCarts({ carts }) {
  return (
    <main>
      <h1>All Carts</h1>
      <div className="grid">
        {carts.map((c) => (
          <div key={c.id} className="card">
            <h2>Cart #{c.id}</h2>
            <p>User ID: {c.userId}</p>
            <p>Total Items: {c.products.length}</p>
            <Link href={`/carts/${c.id}`} className="btn">
              View Cart
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
