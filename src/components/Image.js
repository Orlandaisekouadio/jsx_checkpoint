import React from "react";
import product from "../product";

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="img-fluid rounded-top"
      style={{
        height: "250px",
        objectFit: "cover",
        width: "100%",
      }}
    />
  );
}

export default Image;
