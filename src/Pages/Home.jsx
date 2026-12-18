import { Link } from "react-router-dom";
import home from "../assets/home.jpeg";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h2>Welcome To My Shop</h2>
        <p>
          Welcome to MyShop, your one-stop destination for online shopping!
          Discover a wide range of trendy fashion, stylish shoes, smart watches,
          and beautiful accessories at affordable prices. We bring you quality
          products, exciting collections, and a convenient shopping experience.
          Explore our latest products and find everything you love in one place.
          Happy Shopping!
        </p>
        <Link to="/shop">
          <button>Shop Now</button>
        </Link>
      </div>
      <div className="home-image">
        <img src={home} alt="Home Image" />
      </div>
    </div>
  );
}

export default Home;
