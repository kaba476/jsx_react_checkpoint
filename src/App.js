import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container, Button } from "react-bootstrap";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Abdoulaye Kaba";
function App() {
  return (
    <Container className="mt-5 d-flex justify-content-center">
      <div style={{ textAlign: "center" }}>

        
        <Card 
          style={{ width: '20rem', borderRadius: "15px", boxShadow: "0 8px 16px rgba(0,0,0,0.3)" }}
          className="p-3"
        >
          <Image />
          <Card.Body>
            <Name />
            <Price />
            <Description />
            <Button 
              variant="primary" 
              style={{ marginTop: "10px", borderRadius: "20px", backgroundColor: "#007bff", border: "none" }}
            >
              Acheter maintenant
            </Button>
          </Card.Body>
        </Card>

        {/* Message Hello */}
        <div className="mt-4">
          {firstName ? (
            <>
              <p style={{ fontSize: "1.3rem", fontWeight: "bold" }}>Hello, {firstName} !</p>
              <img 
                src="https://cdn-icons-png.flaticon.com/512/147/147144.png" 
                alt="Avatar" 
                style={{ width: "120px", borderRadius: "50%", marginTop: "10px", border: "3px solid #007bff" }} 
              />
            </>
          ) : (
            <p style={{ fontSize: "1.3rem", fontWeight: "bold" }}>Salam! </p>
          )}
        </div>

      </div>
    </Container>
  );
}

export default App;
