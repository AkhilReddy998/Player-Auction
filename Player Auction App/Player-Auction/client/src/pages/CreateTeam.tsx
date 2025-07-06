import React, { useState } from "react";
import { Card, Button, Form, Row, Col } from "react-bootstrap";

const shortcutKeys = [
  { value: "A", label: "A" },
  { value: "B", label: "B" },
  { value: "C", label: "C" },
  { value: "D", label: "D" },
];

const CreateTeam: React.FC = () => {
  const [logo, setLogo] = useState<string | null>(null);
  const [form, setForm] = useState({
    teamName: "",
    teamShortName: "",
    shortcutKey: "",
  });

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setLogo(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Submit logic here
    alert("Team created! (mock)");
  };

  return (
    <div className="container py-4">
      <div className="mb-3">
        <span className="text-muted">
          HOME &gt; DASHBOARD &gt; MY AUCTION &gt; AUCTION DETAIL &gt; TEAM &gt;{" "}
        </span>
        <span className="fw-bold">CREATE TEAM</span>
      </div>
      <h2 className="fw-bold text-primary mb-4">CREATE TEAM</h2>
      <Form onSubmit={handleSubmit} className="row g-4">
        <Col md={3} className="d-flex flex-column align-items-center">
          <Card className="p-3 align-items-center">
            <div className="mb-2">
              {logo ? (
                <img
                  src={logo}
                  alt="Team Logo"
                  style={{
                    width: 80,
                    height: 80,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              ) : (
                <img
                  src="/team-placeholder.png"
                  alt="Team Logo"
                  style={{
                    width: 80,
                    height: 80,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              )}
            </div>
            <Form.Group controlId="formLogo">
              <Form.Label className="small">Team Logo</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
              />
            </Form.Group>
          </Card>
        </Col>
        <Col md={9}>
          <Card className="p-4">
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formTeamName">
                  <Form.Label>Team Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="teamName"
                    value={form.teamName}
                    onChange={handleChange}
                    placeholder="Team Name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formTeamShortName">
                  <Form.Label>Team Short Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="teamShortName"
                    value={form.teamShortName}
                    onChange={handleChange}
                    placeholder="Team Short Name"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formShortcutKey">
                  <Form.Label>Shortcut Key *</Form.Label>
                  <Form.Select
                    name="shortcutKey"
                    value={form.shortcutKey}
                    onChange={handleChange}
                    required
                  >
                    <option value="">--select--</option>
                    {shortcutKeys.map((k) => (
                      <option key={k.value} value={k.value}>
                        {k.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <div className="d-flex gap-3 mt-4">
              <Button type="submit" variant="primary">
                SAVE AND ADD NEW
              </Button>
              <Button type="button" variant="outline-primary">
                ADD TEAM
              </Button>
            </div>
          </Card>
        </Col>
      </Form>
    </div>
  );
};

export default CreateTeam;
