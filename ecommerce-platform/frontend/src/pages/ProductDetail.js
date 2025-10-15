import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { productsAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getCartItemQuantity } = useCart();
  const { isAuthenticated } = useAuth();
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading, error } = useQuery(
    ['product', id],
    () => productsAPI.getById(id),
    {
      select: (response) => response.data
    }
  );

  const cartQuantity = getCartItemQuantity(product?.id);

  const handleAddToCart = () => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    addToCart(product.id, quantity);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Loading product..." />;
  }

  if (error || !product) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Product Not Found</Alert.Heading>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <Button variant="outline-danger" onClick={() => navigate('/products')}>
            Back to Products
          </Button>
        </Alert>
      </Container>
    );
  }

  const isInStock = product.stock > 0 && product.status === 'ACTIVE';

  return (
    <Container className="py-4">
      <Row>
        <Col lg={6}>
          <Card>
            <Card.Img
              variant="top"
              src={product.imageUrl || 'https://via.placeholder.com/500x500?text=No+Image'}
              alt={product.name}
              style={{ height: '500px', objectFit: 'cover' }}
            />
          </Card>
        </Col>
        
        <Col lg={6}>
          <div className="mb-3">
            <Badge bg="secondary" className="mb-2">
              {product.categoryName}
            </Badge>
            <h1 className="h2 mb-3">{product.name}</h1>
          </div>

          <div className="mb-4">
            <span className="price h3 me-3">${product.price}</span>
            <span className="text-muted">
              {product.stock} in stock
            </span>
          </div>

          <div className="mb-4">
            <h5>Description</h5>
            <p className="text-muted">{product.description}</p>
          </div>

          {isInStock && (
            <div className="mb-4">
              <h6>Quantity</h6>
              <div className="d-flex align-items-center mb-3">
                <Button
                  variant="outline-secondary"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <Badge bg="secondary" className="mx-3 fs-6">
                  {quantity}
                </Badge>
                <Button
                  variant="outline-secondary"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= product.stock}
                >
                  +
                </Button>
              </div>
            </div>
          )}

          <div className="d-grid gap-2">
            {isInStock ? (
              <>
                <Button
                  variant="success"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={cartQuantity > 0}
                >
                  {cartQuantity > 0 ? `In Cart (${cartQuantity})` : 'Add to Cart'}
                </Button>
                <Button variant="outline-primary" size="lg">
                  Buy Now
                </Button>
              </>
            ) : (
              <Button variant="secondary" size="lg" disabled>
                Out of Stock
              </Button>
            )}
          </div>

          <div className="mt-4">
            <h6>Product Details</h6>
            <ul className="list-unstyled">
              <li><strong>Category:</strong> {product.categoryName}</li>
              <li><strong>Stock:</strong> {product.stock} available</li>
              <li><strong>Status:</strong> {product.status}</li>
            </ul>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;
