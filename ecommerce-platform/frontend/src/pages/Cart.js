import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';

const Cart = () => {
  const { cartItems, totalPrice, totalItems, loading, updateCartItem, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartItem(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) {
    return <LoadingSpinner text="Loading cart..." />;
  }

  if (cartItems.length === 0) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <i className="fas fa-shopping-cart text-muted mb-4" style={{ fontSize: '4rem' }}></i>
            <h3>Your cart is empty</h3>
            <p className="text-muted mb-4">Looks like you haven't added any items to your cart yet.</p>
            <Button as={Link} to="/products" variant="primary" size="lg">
              Continue Shopping
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row>
        <Col lg={8}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Shopping Cart</h2>
            <Button variant="outline-danger" size="sm" onClick={clearCart}>
              Clear Cart
            </Button>
          </div>

          <Card>
            <Card.Body className="p-0">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <Row className="align-items-center">
                    <Col md={2}>
                      <img
                        src={item.productImageUrl || 'https://via.placeholder.com/100x100?text=No+Image'}
                        alt={item.productName}
                        className="img-fluid rounded"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      />
                    </Col>
                    <Col md={4}>
                      <h6 className="mb-1">{item.productName}</h6>
                      <small className="text-muted">${item.productPrice}</small>
                    </Col>
                    <Col md={3}>
                      <div className="d-flex align-items-center">
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                          disabled={loading}
                        >
                          -
                        </Button>
                        <Badge bg="secondary" className="mx-2">
                          {item.quantity}
                        </Badge>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                          disabled={loading}
                        >
                          +
                        </Button>
                      </div>
                    </Col>
                    <Col md={2}>
                      <div className="text-end">
                        <strong>${item.subtotal}</strong>
                      </div>
                    </Col>
                    <Col md={1}>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeFromCart(item.productId)}
                        disabled={loading}
                      >
                        <i className="fas fa-trash"></i>
                      </Button>
                    </Col>
                  </Row>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sticky-top" style={{ top: '20px' }}>
            <Card.Header>
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Items ({totalItems}):</span>
                <span>${totalPrice}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Tax:</span>
                <span>${(totalPrice * 0.1).toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="total-price">
                  ${(totalPrice * 1.1).toFixed(2)}
                </strong>
              </div>
              
              <Button
                variant="success"
                size="lg"
                className="w-100 mb-2"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>
              
              <Button as={Link} to="/products" variant="outline-primary" className="w-100">
                Continue Shopping
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
