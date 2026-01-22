import React, { useState } from "react";
import { Card, Button } from "react-bootstrap";

function ProductCard({ item }) {
  const [qty, setQty] = useState(0);

  return (
    <Card className="mb-3 shadow">
      <Card.Img variant="top" src={item.image} />
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text>{item.price}</Card.Text>
        <div className="d-flex align-items-center">
          <Button variant="secondary" onClick={() => setQty(qty - 1)} disabled={qty <= 0}>-</Button>
          <span className="mx-2">{qty}</span>
          <Button variant="secondary" onClick={() => setQty(qty + 1)}>+</Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
