import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Navbar,
  Nav,
  Dropdown,
  Badge,
} from "react-bootstrap";
import {
  FaTrophy,
  FaUsers,
  FaGavel,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaUser,
  FaBell,
  FaSearch,
  FaPlus,
  FaFilter,
} from "react-icons/fa";
import { toast } from "react-toastify";

export const AdminDashboard: React.FC = () => {
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState("");
  const [activeAuctions, setActiveAuctions] = useState(5);
  const [totalUsers, setTotalUsers] = useState(1247);
  const [totalRevenue, setTotalRevenue] = useState(125000);
  const [recentBids, setRecentBids] = useState(23);
  const navigate = useNavigate();

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    const role = localStorage.getItem("userRole");

    if (email) {
      setUserEmail(email);
      setUserRole(role || "user");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const statsCards = [
    {
      title: "Active Auctions",
      value: activeAuctions,
      icon: <FaGavel className="text-primary" size={24} />,
      color: "primary",
      change: "+12%",
      changeType: "increase",
    },
    {
      title: "Total Users",
      value: totalUsers.toLocaleString(),
      icon: <FaUsers className="text-success" size={24} />,
      color: "success",
      change: "+8%",
      changeType: "increase",
    },
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: <FaChartLine className="text-warning" size={24} />,
      color: "warning",
      change: "+15%",
      changeType: "increase",
    },
    {
      title: "Recent Bids",
      value: recentBids,
      icon: <FaTrophy className="text-info" size={24} />,
      color: "info",
      change: "+5%",
      changeType: "increase",
    },
  ];

  const quickActions = [
    {
      title: "Create Auction",
      description: "Start a new player auction",
      icon: <FaPlus className="text-primary" size={20} />,
      action: () => handleNavigation("/auctions/create"),
      color: "primary",
    },
    {
      title: "Manage Players",
      description: "Add or edit player profiles",
      icon: <FaUsers className="text-success" size={20} />,
      action: () => handleNavigation("/players-list"),
      color: "success",
    },
    {
      title: "View Reports",
      description: "Analytics and insights",
      icon: <FaChartLine className="text-warning" size={20} />,
      action: () => handleNavigation("/view-reports"),
      color: "warning",
    },
    {
      title: "Settings",
      description: "Configure system settings",
      icon: <FaCog className="text-info" size={20} />,
      action: () => handleNavigation("/settings"),
      color: "info",
    },
  ];

  return (
    <div className="dashboard-page">
      {/* Navigation Bar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="px-3">
        <Container fluid>
          <Navbar.Brand className="fw-bold">
            <FaTrophy className="me-2" />
            Super Player Auction
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link active>Dashboard</Nav.Link>
              <Nav.Link onClick={() => handleNavigation("/auctions")}>
                Auctions
              </Nav.Link>
              <Nav.Link onClick={() => handleNavigation("/players")}>
                Players
              </Nav.Link>
              <Nav.Link onClick={() => handleNavigation("/bids")}>
                Bids
              </Nav.Link>
              <Nav.Link onClick={() => handleNavigation("/reports")}>
                Reports
              </Nav.Link>
            </Nav>

            <Nav className="ms-auto">
              <Nav.Link className="position-relative me-3">
                <FaBell size={18} />
                <Badge
                  bg="danger"
                  className="position-absolute top-0 start-100 translate-middle rounded-pill"
                  style={{ fontSize: "0.6rem" }}
                >
                  3
                </Badge>
              </Nav.Link>

              <Dropdown align="end">
                <Dropdown.Toggle
                  variant="dark"
                  id="dropdown-basic"
                  className="d-flex align-items-center"
                >
                  <FaUser className="me-2" />
                  {userEmail}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Header>
                    <div className="fw-bold">{userEmail}</div>
                    <small className="text-muted">{userRole}</small>
                  </Dropdown.Header>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={() => handleNavigation("/profile")}>
                    <FaUser className="me-2" />
                    Profile
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => handleNavigation("/settings")}>
                    <FaCog className="me-2" />
                    Settings
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">
                    <FaSignOutAlt className="me-2" />
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container fluid className="py-4">
        {/* Welcome Section */}
        <Row className="mb-4">
          <Col>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="h3 mb-1">
                  Welcome back, {userEmail.split("@")[0]}!
                </h1>
                <p className="text-muted mb-0">
                  Here's what's happening with your auctions today.
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleNavigation("/auctions/create")}
              >
                <FaPlus className="me-2" />
                Create Auction
              </Button>
            </div>
          </Col>
        </Row>

        {/* Stats Cards */}
        <Row className="mb-4">
          {statsCards.map((stat, index) => (
            <Col key={index} xs={12} sm={6} lg={3} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h6 className="text-muted mb-1">{stat.title}</h6>
                      <h3 className="fw-bold mb-1">{stat.value}</h3>
                      <small
                        className={`text-${
                          stat.changeType === "increase" ? "success" : "danger"
                        }`}
                      >
                        {stat.change} from last month
                      </small>
                    </div>
                    <div
                      className={`bg-${stat.color} bg-opacity-10 p-2 rounded`}
                    >
                      {stat.icon}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Quick Actions */}
        <Row className="mb-4">
          <Col>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-bottom">
                <h5 className="mb-0">Quick Actions</h5>
              </Card.Header>
              <Card.Body>
                <Row>
                  {quickActions.map((action, index) => (
                    <Col key={index} xs={12} sm={6} lg={3} className="mb-3">
                      <Button
                        variant="outline-light"
                        className="w-100 h-100 p-3 text-start border"
                        onClick={action.action}
                      >
                        <div className="d-flex align-items-center">
                          <div
                            className={`bg-${action.color} bg-opacity-10 p-2 rounded me-3`}
                          >
                            {action.icon}
                          </div>
                          <div>
                            <div className="fw-semibold">{action.title}</div>
                            <small className="text-muted">
                              {action.description}
                            </small>
                          </div>
                        </div>
                      </Button>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Recent Activity & Quick Stats */}
        <Row>
          <Col lg={8} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-bottom d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Recent Activity</h5>
                <Button variant="outline-primary" size="sm">
                  View All
                </Button>
              </Card.Header>
              <Card.Body>
                <div className="activity-item d-flex align-items-center py-2 border-bottom">
                  <div className="bg-success bg-opacity-10 p-2 rounded me-3">
                    <FaGavel className="text-success" size={16} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">New bid placed on Messi</div>
                    <small className="text-muted">
                      $2.5M by Team Barcelona • 2 minutes ago
                    </small>
                  </div>
                </div>
                <div className="activity-item d-flex align-items-center py-2 border-bottom">
                  <div className="bg-primary bg-opacity-10 p-2 rounded me-3">
                    <FaUsers className="text-primary" size={16} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">New user registered</div>
                    <small className="text-muted">
                      john.doe@example.com • 5 minutes ago
                    </small>
                  </div>
                </div>
                <div className="activity-item d-flex align-items-center py-2 border-bottom">
                  <div className="bg-warning bg-opacity-10 p-2 rounded me-3">
                    <FaTrophy className="text-warning" size={16} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">Auction ended: Ronaldo</div>
                    <small className="text-muted">
                      Sold for $3.2M to Real Madrid • 1 hour ago
                    </small>
                  </div>
                </div>
                <div className="activity-item d-flex align-items-center py-2">
                  <div className="bg-info bg-opacity-10 p-2 rounded me-3">
                    <FaChartLine className="text-info" size={16} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">Revenue milestone reached</div>
                    <small className="text-muted">
                      $125K total revenue this month • 2 hours ago
                    </small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-bottom">
                <h5 className="mb-0">Top Performers</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-warning bg-opacity-10 p-2 rounded me-3">
                    <span className="fw-bold text-warning">1</span>
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">Lionel Messi</div>
                    <small className="text-muted">$2.5M current bid</small>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-secondary bg-opacity-10 p-2 rounded me-3">
                    <span className="fw-bold text-secondary">2</span>
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">Cristiano Ronaldo</div>
                    <small className="text-muted">$2.1M current bid</small>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-success bg-opacity-10 p-2 rounded me-3">
                    <span className="fw-bold text-success">3</span>
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">Kylian Mbappé</div>
                    <small className="text-muted">$1.8M current bid</small>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="bg-info bg-opacity-10 p-2 rounded me-3">
                    <span className="fw-bold text-info">4</span>
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">Erling Haaland</div>
                    <small className="text-muted">$1.5M current bid</small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
