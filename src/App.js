// Import Section
import "./App.css";
import React from "react";
import { Card } from "react-bootstrap";
import Image from "./Image";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";

// This is my name declaration
const myName = "Amigos";
function App() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100">
      {/* The Card Body */}
      <Card style={{ width: "22rem" }} className="shadow">
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>
      {/* Greetings display */}
      <div className="mt-3 text-center">
        {myName ? (
          <>
            <h4>Hello, {myName}!</h4>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc95qTC0oboD-lQw01rvIWaad9WLYQiqc6zw&s"
              alt="greeting"
              className="mt-2 rounded-circle"
            />
          </>
        ) : (
          <h4>Hello, there!</h4>
        )}
      </div>
    </div>
  );
}

export default App;
