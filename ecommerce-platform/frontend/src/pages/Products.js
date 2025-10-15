import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, Pagination } from 'react-bootstrap';
import { useQuery } from 'react-query';
import { productsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Products = () => {
  const [page, setPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  const { data, isLoading, error } = useQuery(
    ['products', page, searchTerm, categoryFilter, sortBy, sortDir],
    () => productsAPI.getAll({
      page,
      size: 12,
      name: searchTerm || undefined,
      categoryId: categoryFilter || undefined,
      sortBy,
      sortDir
    }),
    {
      keepPreviousData: true
    }
  );

  const products = data?.data?.content || [];
  const totalPages = data?.data?.totalPages || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage - 1);
    window.scrollTo(0, 0);
  };

  if (isLoading) {
    return <LoadingSpinner text="Loading products..." />;
  }

  if (error) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <h3>Error loading products</h3>
          <p className="text-muted">Please try again later.</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row>
        <Col lg={3} className="mb-4">
          <div className="bg-white p-3 rounded shadow-sm">
            <h5 className="mb-3">Filters</h5>
            
            <Form onSubmit={handleSearch} className="mb-3">
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button variant="outline-primary" type="submit">
                  <i className="fas fa-search"></i>
                </Button>
              </InputGroup>
            </Form>

            <Form.Group className="mb-3">
              <Form.Label>Sort By</Form.Label>
              <Form.Select
                value={`${sortBy}-${sortDir}`}
                onChange={(e) => {
                  const [field, direction] = e.target.value.split('-');
                  setSortBy(field);
                  setSortDir(direction);
                  setPage(0);
                }}
              >
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="createdAt-desc">Newest First</option>
              </Form.Select>
            </Form.Group>

            <Button 
              variant="outline-secondary" 
              size="sm" 
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('');
                setSortBy('name');
                setSortDir('asc');
                setPage(0);
              }}
            >
              Clear Filters
            </Button>
          </div>
        </Col>

        <Col lg={9}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Products</h2>
            <span className="text-muted">
              {data?.data?.totalElements || 0} products found
            </span>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-5">
              <i className="fas fa-search text-muted mb-3" style={{ fontSize: '3rem' }}></i>
              <h4>No products found</h4>
              <p className="text-muted">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <>
              <Row>
                {products.map((product) => (
                  <Col key={product.id} lg={4} md={6} className="mb-4">
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>

              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                  <Pagination>
                    <Pagination.First 
                      onClick={() => handlePageChange(1)} 
                      disabled={page === 0}
                    />
                    <Pagination.Prev 
                      onClick={() => handlePageChange(page)} 
                      disabled={page === 0}
                    />
                    
                    {[...Array(Math.min(5, totalPages))].map((_, index) => {
                      const pageNumber = Math.max(0, Math.min(totalPages - 5, page - 2)) + index + 1;
                      if (pageNumber > totalPages) return null;
                      
                      return (
                        <Pagination.Item
                          key={pageNumber}
                          active={pageNumber === page + 1}
                          onClick={() => handlePageChange(pageNumber)}
                        >
                          {pageNumber}
                        </Pagination.Item>
                      );
                    })}
                    
                    <Pagination.Next 
                      onClick={() => handlePageChange(page + 2)} 
                      disabled={page === totalPages - 1}
                    />
                    <Pagination.Last 
                      onClick={() => handlePageChange(totalPages)} 
                      disabled={page === totalPages - 1}
                    />
                  </Pagination>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Products;
