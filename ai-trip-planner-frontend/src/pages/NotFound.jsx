import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <Container className="py-5">
            <Row className="justify-content-center text-center">
                <Col lg={6}>
                    <div className="py-5">
                        <i className="bi bi-compass display-1 text-primary mb-4"></i>
                        <h1 className="display-4 fw-bold mb-3">404</h1>
                        <h2 className="h4 mb-3">Oops! You seem to be lost</h2>
                        <p className="text-muted mb-4">
                            The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
                        </p>
                        <div className="d-flex justify-content-center gap-3">
                            <Button as={Link} to="/" variant="primary" size="lg">
                                <i className="bi bi-house me-2"></i>
                                Go Home
                            </Button>
                            <Button as={Link} to="/dashboard" variant="outline-primary" size="lg">
                                <i className="bi bi-speedometer2 me-2"></i>
                                Dashboard
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default NotFound;
