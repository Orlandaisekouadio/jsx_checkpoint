import React from "react";

import { Card, Container } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Junior";

function App() {
  return (
    <>
      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #141e30, #243b55)",
          padding: "40px",
        }}
      >
        <Card
          style={{
            width: "24rem",
            border: "none",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          }}
        >
          <Image />

          <Card.Body className="text-center">
            <Name />
            <Price />
            <Description />
          </Card.Body>
        </Card>

        <div className="text-center mt-4 text-white">
          <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>

          {firstName && (
            <img
              src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
              alt="profile"
              style={{
                width: "120px",
                marginTop: "15px",
              }}
            />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
