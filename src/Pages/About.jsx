import React from "react";
import { Link } from "react-router-dom";
import about from "../assets/about.jpeg";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h2>Welcome to MyShop</h2>

        <p>
          MyShop is your one-stop destination for online shopping. We offer a
          wide range of quality products at affordable prices to make your
          shopping experience simple and enjoyable.Our goal is to provide the
          best products, excellent customer service, and a convenient shopping
          experience. We always focus on quality and customer satisfaction.
        </p>

        <Link to="/shop" className="explore-btn">
          Explore Products
        </Link>
      </div>

      <div className="about-image">
        <img src={about} alt="About MyShop" />
      </div>
    </div>
  );
}

export default About;
