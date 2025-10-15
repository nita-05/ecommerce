import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <h5 className="text-white mb-3">
              <i className="fas fa-store me-2"></i>
              E-Commerce Store
            </h5>
            <p className="text-muted">
              Your one-stop destination for quality products at unbeatable prices. 
              Shop with confidence and enjoy fast, secure delivery.
            </p>
          </Col>
          
          <Col md={2} className="mb-4">
            <h6 className="text-white mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/products" className="text-muted text-decoration-none">
                  Products
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-muted text-decoration-none">
                  About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-muted text-decoration-none">
                  Contact
                </Link>
              </li>
            </ul>
          </Col>
          
          <Col md={2} className="mb-4">
            <h6 className="text-white mb-3">Customer Service</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/help" className="text-muted text-decoration-none">
                  Help Center
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/shipping" className="text-muted text-decoration-none">
                  Shipping Info
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/returns" className="text-muted text-decoration-none">
                  Returns
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/privacy" className="text-muted text-decoration-none">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </Col>
          
          <Col md={4} className="mb-4">
            <h6 className="text-white mb-3">Connect With Us</h6>
            <div className="mb-3">
              <a href="#" className="text-muted me-3">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-muted me-3">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-muted me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-muted me-3">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
            <p className="text-muted small">
              <i className="fas fa-envelope me-2"></i>
              support@ecommerce.com
            </p>
            <p className="text-muted small">
              <i className="fas fa-phone me-2"></i>
              +1 (555) 123-4567
            </p>
          </Col>
        </Row>
        
        <hr className="my-4" />
        
        <Row className="align-items-center">
          <Col md={6}>
            <p className="text-muted mb-0 small">
              © 2024 E-Commerce Store. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="text-muted mb-0 small">
              Built with <i className="fas fa-heart text-danger"></i> using Spring Boot & React
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
