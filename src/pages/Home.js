import React from "react";
import "../assets/Home.scss";
import Display from "../components/Display";

const Home = ({ recipe }) => {
  return (
    <div>
      <h1>Meal App</h1>
      <Display />
    </div>
  );
};

export default Home;
