import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, getCartItemQuantity } = useCart();
  const cartQuantity = getCartItemQuantity(product.id);

  const handleAddToCart = () => {
    addToCart(product.id, 1);
  };

  const isInStock = product.stock > 0 && product.status === 'ACTIVE';

  return (
    <Card className="product-card h-100">
      <div className="position-relative">
        <Card.Img 
          variant="top" 
          src={product.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'} 
          className="product-image"
          alt={product.name}
        />
        {!isInStock && (
          <Badge bg="danger" className="stock-badge">
            Out of Stock
          </Badge>
        )}
        {product.stock <= 10 && product.stock > 0 && (
          <Badge bg="warning" className="stock-badge">
            Low Stock
          </Badge>
        )}
      </div>
      
      <Card.Body className="d-flex flex-column">
        <Card.Title className="h6">{product.name}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {product.description?.substring(0, 100)}
          {product.description?.length > 100 && '...'}
        </Card.Text>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="price">${product.price}</span>
            <small className="text-muted">
              {product.stock} in stock
            </small>
          </div>
          
          <div className="d-grid gap-2">
            <Button 
              as={Link} 
              to={`/products/${product.id}`} 
              variant="outline-primary" 
              size="sm"
            >
              View Details
            </Button>
            
            {isInStock ? (
              <Button 
                variant="success" 
                size="sm"
                onClick={handleAddToCart}
                disabled={cartQuantity > 0}
              >
                {cartQuantity > 0 ? `In Cart (${cartQuantity})` : 'Add to Cart'}
              </Button>
            ) : (
              <Button variant="secondary" size="sm" disabled>
                Out of Stock
              </Button>
            )}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
