import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { productsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const { data: featuredProducts, isLoading } = useQuery(
    'featured-products',
    () => productsAPI.getAll({ page: 0, size: 8, sortBy: 'createdAt', sortDir: 'desc' }),
    {
      select: (response) => response.data.content || []
    }
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Welcome to Our E-Commerce Store
              </h1>
              <p className="lead mb-4">
                Discover amazing products at unbeatable prices. 
                Shop with confidence and enjoy fast, secure delivery.
              </p>
              <Button as={Link} to="/products" variant="light" size="lg">
                Shop Now
              </Button>
            </Col>
            <Col lg={6}>
              <div className="text-center">
                <i className="fas fa-shopping-bag" style={{ fontSize: '8rem', opacity: 0.3 }}></i>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold">Why Choose Us?</h2>
              <p className="lead text-muted">We provide the best shopping experience</p>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body>
                  <i className="fas fa-shipping-fast text-primary mb-3" style={{ fontSize: '3rem' }}></i>
                  <h5 className="card-title">Fast Delivery</h5>
                  <p className="card-text text-muted">
                    Get your orders delivered quickly with our reliable shipping partners.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body>
                  <i className="fas fa-shield-alt text-success mb-3" style={{ fontSize: '3rem' }}></i>
                  <h5 className="card-title">Secure Payment</h5>
                  <p className="card-text text-muted">
                    Your payments are protected with industry-standard security measures.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body>
                  <i className="fas fa-headset text-info mb-3" style={{ fontSize: '3rem' }}></i>
                  <h5 className="card-title">24/7 Support</h5>
                  <p className="card-text text-muted">
                    Our customer support team is always here to help you.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Products Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold">Featured Products</h2>
              <p className="lead text-muted">Check out our latest and most popular items</p>
            </Col>
          </Row>
          <Row>
            {featuredProducts?.map((product) => (
              <Col key={product.id} lg={3} md={6} className="mb-4">
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
          <Row className="text-center mt-4">
            <Col>
              <Button as={Link} to="/products" variant="outline-primary" size="lg">
                View All Products
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section className="py-5 bg-dark text-white">
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h3 className="fw-bold mb-3">Stay Updated</h3>
              <p className="lead mb-4">
                Subscribe to our newsletter and get the latest deals and updates.
              </p>
              <div className="d-flex justify-content-center">
                <div className="input-group" style={{ maxWidth: '400px' }}>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Enter your email"
                  />
                  <Button variant="primary" type="button">
                    Subscribe
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;
