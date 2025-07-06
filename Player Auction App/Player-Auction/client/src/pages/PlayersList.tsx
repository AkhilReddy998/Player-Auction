import React from "react";
import { Card, Button, Row, Col, Badge } from "react-bootstrap";

const players = [
  {
    id: 1,
    name: "ManjuReddy",
    age: 45,
    role: "Bowler",
    batting: "Right Hand Batsman",
    image: "/player1.jpg",
    price: 2400,
    soldTo: "SINGAPORE BULLDOZERS",
  },
  {
    id: 2,
    name: "Nagesh killi",
    age: 31,
    role: "Batsman",
    batting: "Right Hand Batsman",
    image: "/player2.jpg",
    price: 350,
    soldTo: "SEEGEHALLI FIGHTING FALCONS",
  },
  // ...add more mock players as needed
];

const PlayersList: React.FC = () => {
  return (
    <div className="container py-4">
      <div className="mb-3">
        <span className="text-muted">
          HOME &gt; DASHBOARD &gt; MY AUCTION &gt; AUCTION DETAIL &gt;{" "}
        </span>
        <span className="fw-bold">PLAYERS</span>
      </div>
      <h2 className="fw-bold text-primary mb-4">PLAYERS</h2>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {players.map((player) => (
          <Col key={player.id}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div className="d-flex align-items-center mb-2">
                  <Badge bg="success" className="me-2">
                    {player.id}
                  </Badge>
                  <span className="fw-bold">{player.name}</span>
                </div>
                <div className="mb-2">
                  <img
                    src={player.image}
                    alt={player.name}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 8,
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div className="mb-1">
                  <strong>Age:</strong> {player.age}
                </div>
                <div className="mb-1">
                  <strong>Role:</strong> {player.role}
                </div>
                <div className="mb-1">
                  <strong>{player.batting}</strong>
                </div>
                <div className="mb-1 text-success fw-bold">₹{player.price}</div>
                <div className="mb-1 small">
                  <span>Sold to </span>
                  <span className="fw-bold text-uppercase text-primary">
                    {player.soldTo}
                  </span>
                </div>
                <div className="d-flex gap-2 mt-2">
                  <Button size="sm" variant="outline-primary">
                    Edit
                  </Button>
                  <Button size="sm" variant="outline-danger">
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default PlayersList;
