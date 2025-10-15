import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>Admin Dashboard</h2>
          <p className="text-muted">Welcome back, {user?.firstName}!</p>
        </Col>
      </Row>

      <Row>
        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <i className="fas fa-users text-primary mb-3" style={{ fontSize: '2rem' }}></i>
              <h5>Users</h5>
              <p className="text-muted">Manage user accounts</p>
              <Badge bg="primary">Coming Soon</Badge>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <i className="fas fa-box text-success mb-3" style={{ fontSize: '2rem' }}></i>
              <h5>Products</h5>
              <p className="text-muted">Manage product catalog</p>
              <Badge bg="success">Available</Badge>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <i className="fas fa-shopping-cart text-info mb-3" style={{ fontSize: '2rem' }}></i>
              <h5>Orders</h5>
              <p className="text-muted">View and manage orders</p>
              <Badge bg="info">Available</Badge>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} className="mb-4">
          <Card className="text-center">
            <Card.Body>
              <i className="fas fa-chart-bar text-warning mb-3" style={{ fontSize: '2rem' }}></i>
              <h5>Analytics</h5>
              <p className="text-muted">View sales analytics</p>
              <Badge bg="warning">Coming Soon</Badge>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2 d-md-flex">
                <Button variant="primary" disabled>
                  <i className="fas fa-plus me-2"></i>
                  Add New Product
                </Button>
                <Button variant="success" disabled>
                  <i className="fas fa-list me-2"></i>
                  View All Orders
                </Button>
                <Button variant="info" disabled>
                  <i className="fas fa-users me-2"></i>
                  Manage Users
                </Button>
                <Button variant="warning" disabled>
                  <i className="fas fa-cog me-2"></i>
                  Settings
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
