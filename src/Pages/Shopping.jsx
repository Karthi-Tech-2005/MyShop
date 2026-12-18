import dress from "../assets/dress1.jpeg";
import dress2 from "../assets/dress2.jpeg";
import dress3 from "../assets/dress3.jpeg";
import dress4 from "../assets/dress4.jpeg";
import computer from "../assets/computer.jpeg";
import shoe from "../assets/shoe.jpeg";
import earbud from "../assets/earbud.jpeg";
import watch from "../assets/watch.jpeg";
import "./Shopping.css";

function Shopping() {
  return (
    <div className="card-container">
      <div className="shop-card">
        <img src={dress} alt="Dress" />
        <h2>Floral Maxi Dress</h2>
        <p>₹5,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={dress2} alt="Dress" />
        <h2>Men's Casual Shirt</h2>
        <p>₹4,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={dress3} alt="Dress" />
        <h2>Beige Sweater</h2>
        <p>₹2,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={dress4} alt="Dress" />
        <h2>Yellow Sweatshirt</h2>
        <p>₹3,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={computer} alt="Dress" />
        <h2>Gaming Computer Setup</h2>
        <p>₹49,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={earbud} alt="Dress" />
        <h2>Wireless Bluetooth Earbuds</h2>
        <p>₹2,499</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={shoe} alt="Dress" />
        <h2>White Casual Sneakers</h2>
        <p>₹1,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={watch} alt="Dress" />
        <h2>Luxury Stainless Steel Watch</h2>
        <p>₹5,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={dress} alt="Dress" />
        <h2>Floral Maxi Dress</h2>
        <p>₹5,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={dress2} alt="Dress" />
        <h2>Men's Casual Shirt</h2>
        <p>₹4,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={dress3} alt="Dress" />
        <h2>Beige Sweater</h2>
        <p>₹2,999</p>
        <button>Buy Now</button>
      </div>
      <div className="shop-card">
        <img src={dress4} alt="Dress" />
        <h2>Yellow Sweatshirt</h2>
        <p>₹3,999</p>
        <button>Buy Now</button>
      </div>
    </div>
  );
}

export default Shopping;
