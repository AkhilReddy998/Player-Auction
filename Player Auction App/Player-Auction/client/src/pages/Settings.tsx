import React, { useState } from "react";
import { Card, Button, Form, Row, Col } from "react-bootstrap";

const mockUser = {
  name: "Karthik Rajahuli",
  email: "superauctionapp@gmail.com",
  mobile: "9591303528",
  city: "Bangalore",
};

const Settings: React.FC = () => {
  const [form, setForm] = useState({ ...mockUser, password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save logic here
    alert("Settings saved! (mock)");
  };

  return (
    <div className="container py-4">
      <div className="mb-3">
        <span className="text-muted">HOME &gt; DASHBOARD &gt; </span>
        <span className="fw-bold">SETTINGS</span>
      </div>
      <h2 className="fw-bold text-primary mb-4">SETTINGS</h2>
      <Card className="p-4">
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="formMobile">
                <Form.Label>Mobile</Form.Label>
                <Form.Control
                  type="text"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="formCity">
                <Form.Label>City</Form.Label>
                <Form.Control
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="formPassword">
                <Form.Label>Change Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter new password"
                />
              </Form.Group>
            </Col>
          </Row>
          <Button type="submit" variant="primary">
            Save Settings
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Settings;
