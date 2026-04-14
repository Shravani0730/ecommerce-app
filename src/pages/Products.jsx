import { useState } from "react";
import "../styles/Products.css";

const Products = ({ cart, setCart }) => {

  const [search, setSearch] = useState("");

  const productList = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
  },
  {
    id: 4,
    name: "Watch",
    price: 3000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    id: 5,
    name: "Shoes",
    price: 2500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 6,
    name: "Bag",
    price: 1500,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
  },
  {
    id: 7,
    name: "Keyboard",
    price: 1200,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
  },
  {
    id: 8,
    name: "Mouse",
    price: 800,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46"
  },
  {
    id: 9,
    name: "Tablet",
    price: 18000,
    image: "https://images.unsplash.com/photo-1542751110-97427bbecf20"
  },
  {
   id: 10,
   name: "Smart TV",
  price: 45000,
  image: "https://images.unsplash.com/photo-1593784991095-a205069470b6"
  },
  {
    id: 11,
    name: "Speaker",
    price: 2200,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
  },
  {
    id: 12,
    name: "Power Bank",
    price: 1000,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
  },
  {
    id: 13,
    name: "Gaming Console",
    price: 40000,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
  },
  {
    id: 14,
    name: "Office Chair",
    price: 7000,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },
  {
    id: 15,
    name: "Lamp",
    price: 900,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"
  }
];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="products-container">

      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="product-grid">
        {productList
          .filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Products;