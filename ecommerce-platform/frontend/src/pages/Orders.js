import React from 'react';
import { Container, Row, Col, Card, Badge, Alert } from 'react-bootstrap';
import { useQuery } from 'react-query';
import { ordersAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Orders = () => {
  const { data, isLoading, error } = useQuery(
    'user-orders',
    () => ordersAPI.getAll({ page: 0, size: 20 }),
    {
      select: (response) => response.data.content || []
    }
  );

  const orders = data || [];

  const getStatusBadge = (status) => {
    const statusColors = {
      PENDING: 'warning',
      CONFIRMED: 'info',
      PROCESSING: 'primary',
      SHIPPED: 'info',
      DELIVERED: 'success',
      CANCELLED: 'danger',
      REFUNDED: 'secondary'
    };
    return statusColors[status] || 'secondary';
  };

  if (isLoading) {
    return <LoadingSpinner text="Loading orders..." />;
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Orders</Alert.Heading>
          <p>There was an error loading your orders. Please try again later.</p>
        </Alert>
      </Container>
    );
  }

  if (orders.length === 0) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <i className="fas fa-shopping-bag text-muted mb-4" style={{ fontSize: '4rem' }}></i>
            <h3>No orders yet</h3>
            <p className="text-muted mb-4">You haven't placed any orders yet.</p>
            <Button variant="primary" href="/products">
              Start Shopping
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">My Orders</h2>
      
      <Row>
        {orders.map((order) => (
          <Col key={order.id} lg={6} className="mb-4">
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-0">Order #{order.orderNumber}</h6>
                  <small className="text-muted">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </small>
                </div>
                <Badge bg={getStatusBadge(order.status)}>
                  {order.status}
                </Badge>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <strong>Total: ${order.total}</strong>
                </div>
                
                {order.orderItems && order.orderItems.length > 0 && (
                  <div className="mb-3">
                    <h6>Items:</h6>
                    <ul className="list-unstyled">
                      {order.orderItems.slice(0, 3).map((item) => (
                        <li key={item.id} className="small">
                          {item.productName} x {item.quantity}
                        </li>
                      ))}
                      {order.orderItems.length > 3 && (
                        <li className="small text-muted">
                          ... and {order.orderItems.length - 3} more items
                        </li>
                      )}
                    </ul>
                  </div>
                )}
                
                <div className="d-flex justify-content-between">
                  <Button variant="outline-primary" size="sm" disabled>
                    View Details
                  </Button>
                  {order.status === 'PENDING' && (
                    <Button variant="outline-danger" size="sm" disabled>
                      Cancel Order
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Orders;
