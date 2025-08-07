import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const LoginPage = () => {
    const { login, isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="login-page min-vh-100 d-flex align-items-center position-relative" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            overflow: 'hidden'
        }}>
            {/* Animated Background Elements */}
            <div className="floating-elements">
                <div className="floating-element login-float-1" style={{
                    position: 'absolute',
                    top: '10%',
                    left: '10%',
                    opacity: '0.1',
                    animation: 'float 6s ease-in-out infinite'
                }}>
                    <i className="bi bi-airplane" style={{fontSize: '4rem', color: 'white'}}></i>
                </div>
                <div className="floating-element login-float-2" style={{
                    position: 'absolute',
                    top: '20%',
                    right: '15%',
                    opacity: '0.08',
                    animation: 'float 8s ease-in-out infinite reverse'
                }}>
                    <i className="bi bi-geo-alt" style={{fontSize: '3rem', color: 'white'}}></i>
                </div>
                <div className="floating-element login-float-3" style={{
                    position: 'absolute',
                    bottom: '20%',
                    left: '20%',
                    opacity: '0.06',
                    animation: 'float 10s ease-in-out infinite'
                }}>
                    <i className="bi bi-compass" style={{fontSize: '3.5rem', color: 'white'}}></i>
                </div>
                <div className="floating-element login-float-4" style={{
                    position: 'absolute',
                    bottom: '10%',
                    right: '10%',
                    opacity: '0.07',
                    animation: 'float 7s ease-in-out infinite reverse'
                }}>
                    <i className="bi bi-map" style={{fontSize: '2.5rem', color: 'white'}}></i>
                </div>
            </div>

            <Container className="position-relative" style={{zIndex: 10}}>
                <Row className="justify-content-center">
                    <Col md={8} lg={6} xl={5}>
                        <Card className="shadow-lg border-0 login-card" style={{
                            borderRadius: '30px',
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(20px)',
                            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)'
                        }}>
                            <Card.Body className="p-5">
                                <div className="text-center mb-5">
                                    <div className="mb-4">
                                        <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style={{
                                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                            padding: '2rem',
                                            boxShadow: '0 15px 35px rgba(102, 126, 234, 0.4)',
                                            animation: 'pulse 2s ease-in-out infinite'
                                        }}>
                                            <i className="bi bi-airplane display-3 text-white"></i>
                                        </div>
                                    </div>
                                    <h1 className="fw-bold mb-2" style={{
                                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        fontSize: '2.5rem'
                                    }}>
                                        Welcome to Wanderly
                                    </h1>
                                    <p className="text-muted fs-5 mb-4">
                                        Your AI-powered travel companion is ready to help you discover the world
                                    </p>
                                    <div className="d-flex justify-content-center gap-4 mb-4">
                                        <div className="text-center">
                                            <i className="bi bi-stars text-warning fs-3"></i>
                                            <div className="small text-muted">AI Planning</div>
                                        </div>
                                        <div className="text-center">
                                            <i className="bi bi-geo-alt text-primary fs-3"></i>
                                            <div className="small text-muted">Smart Routes</div>
                                        </div>
                                        <div className="text-center">
                                            <i className="bi bi-calendar-heart text-danger fs-3"></i>
                                            <div className="small text-muted">Perfect Timing</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-grid mb-4">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        onClick={login}
                                        className="py-3 fw-bold position-relative overflow-hidden"
                                        style={{
                                            borderRadius: '20px',
                                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                            border: 'none',
                                            fontSize: '1.2rem',
                                            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.6)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
                                        }}
                                    >
                                        <i className="bi bi-google me-3"></i>
                                        Start Your Journey with Google
                                    </Button>
                                </div>

                                <div className="text-center mb-4">
                                    <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                                        <i className="bi bi-shield-check text-success fs-5"></i>
                                        <span className="text-muted fw-medium">Secure Google Authentication</span>
                                    </div>
                                    <div className="d-flex justify-content-center gap-4">
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-check-circle text-success me-2"></i>
                                            <small className="text-muted">Free to use</small>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-check-circle text-success me-2"></i>
                                            <small className="text-muted">No credit card</small>
                                        </div>
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-check-circle text-success me-2"></i>
                                            <small className="text-muted">Instant access</small>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <small className="text-muted">
                                        By signing in, you agree to our 
                                        <a href="#" className="text-decoration-none ms-1">Terms of Service</a> and 
                                        <a href="#" className="text-decoration-none ms-1">Privacy Policy</a>
                                    </small>
                                </div>
                            </Card.Body>
                        </Card>
                        
                        {/* Features Preview */}
                        <div className="text-center mt-4">
                            <div className="row g-3">
                                <div className="col-4">
                                    <div className="text-white text-center">
                                        <i className="bi bi-lightning-charge fs-4 mb-2 d-block"></i>
                                        <small className="opacity-75">Instant Planning</small>
                                    </div>
                                </div>
                                <div className="col-4">
                                    <div className="text-white text-center">
                                        <i className="bi bi-globe fs-4 mb-2 d-block"></i>
                                        <small className="opacity-75">Global Coverage</small>
                                    </div>
                                </div>
                                <div className="col-4">
                                    <div className="text-white text-center">
                                        <i className="bi bi-heart fs-4 mb-2 d-block"></i>
                                        <small className="opacity-75">Loved by 10K+</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default LoginPage;
