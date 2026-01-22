import React from "react";
import ProductCard from "./ProductCard";
import { Container, Row, Col } from "react-bootstrap";

const products = [
  { id: 1, name: "Product 1", price: "$10", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Product 2", price: "$20", image: "https://via.placeholder.com/150" },
  { id: 3, name: "Product 3", price: "$30", image: "https://via.placeholder.com/150" }
];

function Home() {
  return (
    <Container className="mt-3">
      <Row>
        {products.map(item => (
          <Col key={item.id} sm={12} md={6} lg={4}>
            <ProductCard item={item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;
