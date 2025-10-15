import React, { useState } from 'react';
import { Navbar as BootstrapNavbar, Nav, Container, NavDropdown, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setExpanded(false);
  };

  const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" expanded={expanded}>
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="fw-bold">
          <i className="fas fa-store me-2"></i>
          E-Commerce
        </BootstrapNavbar.Brand>
        
        <BootstrapNavbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setExpanded(!expanded)}
        />
        
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/products" onClick={() => setExpanded(false)}>
              Products
            </Nav.Link>
          </Nav>
          
          <Nav>
            {isAuthenticated() ? (
              <>
                <Nav.Link as={Link} to="/cart" onClick={() => setExpanded(false)}>
                  <i className="fas fa-shopping-cart me-1"></i>
                  Cart
                  {cartItemsCount > 0 && (
                    <Badge bg="danger" className="ms-1">
                      {cartItemsCount}
                    </Badge>
                  )}
                </Nav.Link>
                
                <NavDropdown title={user?.username || 'User'} id="user-dropdown">
                  <NavDropdown.Item as={Link} to="/profile">
                    <i className="fas fa-user me-2"></i>
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/orders">
                    <i className="fas fa-list-alt me-2"></i>
                    Orders
                  </NavDropdown.Item>
                  {isAdmin() && (
                    <NavDropdown.Item as={Link} to="/admin">
                      <i className="fas fa-cog me-2"></i>
                      Admin Dashboard
                    </NavDropdown.Item>
                  )}
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt me-2"></i>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" onClick={() => setExpanded(false)}>
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register" onClick={() => setExpanded(false)}>
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
