import React from "react";
import { Card, Row, Col } from "react-bootstrap";

const metrics = [
  { title: "Total Players", value: 120 },
  { title: "Sold Players", value: 100 },
  { title: "Unsold Players", value: 20 },
  { title: "Total Revenue", value: "₹2,50,000" },
  { title: "Avg. Sold Price", value: "₹2,500" },
];

const ViewReports: React.FC = () => {
  return (
    <div className="container py-4">
      <div className="mb-3">
        <span className="text-muted">HOME &gt; DASHBOARD &gt; </span>
        <span className="fw-bold">VIEW REPORTS</span>
      </div>
      <h2 className="fw-bold text-primary mb-4">VIEW REPORTS</h2>
      <Row className="mb-4" xs={1} sm={2} md={3} lg={5}>
        {metrics.map((m, idx) => (
          <Col key={idx} className="mb-3">
            <Card className="text-center p-3 shadow-sm">
              <Card.Body>
                <div className="fw-bold fs-5 mb-2">{m.title}</div>
                <div className="fs-4 text-primary">{m.value}</div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Card className="p-4">
        <div className="fw-bold mb-3">
          Auction Analytics Chart (Coming Soon)
        </div>
        <div
          style={{
            height: 300,
            background: "#f8f9fa",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span className="text-muted">[Chart Placeholder]</span>
        </div>
      </Card>
    </div>
  );
};

export default ViewReports;
