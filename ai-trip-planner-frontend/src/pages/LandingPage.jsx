import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useScrollAnimation from '../hooks/useScrollAnimation';

const LandingPage = () => {
    const { isAuthenticated } = useAuth();
    const [featuresRef, featuresVisible] = useScrollAnimation();
    const [testimonialsRef, testimonialsVisible] = useScrollAnimation();

    const features = [
        {
            icon: 'bi-robot',
            title: 'AI-Powered Planning',
            description: 'Let our advanced AI create personalized itineraries based on your preferences, interests, and travel style in seconds.'
        },
        {
            icon: 'bi-geo-alt',
            title: 'Smart Destinations',
            description: 'Discover hidden gems and popular attractions tailored to your travel style, budget, and local insights.'
        },
        {
            icon: 'bi-calendar-check',
            title: 'Flexible Scheduling',
            description: 'Easily adjust your itinerary with intelligent suggestions and real-time updates for optimal planning.'
        },
        {
            icon: 'bi-people',
            title: 'Group Planning',
            description: 'Plan trips for solo adventures, romantic getaways, family vacations, or business trips with smart recommendations.'
        },
        {
            icon: 'bi-currency-rupee',
            title: 'Budget Management',
            description: 'Stay within budget with smart cost estimation, money-saving recommendations, and transparent pricing.'
        },
        {
            icon: 'bi-filetype-pdf',
            title: 'Download as PDF',
            description: 'Export your complete itinerary as a professionally formatted PDF with all details.'
        }
    ];

    const testimonials = [
        {
            name: 'Sarah Johnson',
            location: 'Mumbai, India',
            text: 'Wanderly saved me hours of research! The itinerary was perfect for my family vacation to Goa.',
            rating: 5
        },
        {
            name: 'Raj Patel',
            location: 'Delhi, India',
            text: 'Amazing recommendations for hidden gems in Rajasthan. The budget planning feature is incredibly helpful.',
            rating: 5
        },
        {
            name: 'Priya Sharma',
            location: 'Bangalore, India',
            text: 'Used it for my solo trip to Kerala. The AI understood exactly what I was looking for. Highly recommended!',
            rating: 5
        }
    ];

    return (
        <div className="landing-page">
            {/* Enhanced Hero Section */}
            <section className="hero-section text-white py-5">
                <div className="floating-elements">
                    <div className="floating-element">
                        <i className="bi bi-airplane" style={{fontSize: '3rem'}}></i>
                    </div>
                    <div className="floating-element">
                        <i className="bi bi-geo-alt" style={{fontSize: '2.5rem'}}></i>
                    </div>
                    <div className="floating-element">
                        <i className="bi bi-compass" style={{fontSize: '2rem'}}></i>
                    </div>
                </div>
                <Container>
                    <Row className="align-items-center min-vh-75">
                        <Col lg={6}>
                            <div className="hero-content">
                                <h1 className="display-3 fw-bold mb-4">
                                    Plan Your Perfect Trip with
                                    <span className="d-block" style={{
                                        background: 'linear-gradient(45deg, #fff, #f093fb)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text'
                                    }}>
                                        AI Intelligence
                                    </span>
                                </h1>
                                <p className="lead mb-4">
                                    🌟 Discover amazing destinations, create personalized itineraries, and make unforgettable memories with our intelligent trip planning assistant powered by cutting-edge AI technology.
                                </p>
                                <div className="hero-buttons d-flex flex-wrap gap-3">
                                    {isAuthenticated ? (
                                        <Button
                                            as={Link}
                                            to="/dashboard"
                                            variant="light"
                                            size="lg"
                                            className="px-4 py-3"
                                        >
                                            <i className="bi bi-speedometer2 me-2"></i>
                                            Go to Dashboard
                                        </Button>
                                    ) : (
                                        <Button
                                            as={Link}
                                            to="/login"
                                            variant="light"
                                            size="lg"
                                            className="px-4 py-3"
                                        >
                                            <i className="bi bi-google me-2"></i>
                                            Get Started Free
                                        </Button>
                                    )}
                                    <Button
                                        variant="outline-light"
                                        size="lg"
                                        className="px-4 py-3"
                                        href="#features"
                                    >
                                        <i className="bi bi-play-circle me-2"></i>
                                        Learn More
                                    </Button>
                                </div>
                                <div className="mt-4 d-flex align-items-center text-white-50">
                                    <div className="me-4">
                                        <i className="bi bi-check-circle me-2"></i>
                                        <small>Free to start</small>
                                    </div>
                                    <div className="me-4">
                                        <i className="bi bi-check-circle me-2"></i>
                                        <small>No credit card required</small>
                                    </div>
                                    <div>
                                        <i className="bi bi-check-circle me-2"></i>
                                        <small>Instant results</small>
                                    </div>
                                </div>
                            </div>
                        </Col>
                        <Col lg={6}>
                            <div className="hero-image text-center">
                                <div className="position-relative">
                                    <i className="bi bi-airplane display-1 text-light"></i>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Enhanced Features Section */}
            <section id="features" className="py-5 bg-light">
                <Container>
                    <div ref={featuresRef} className={`scroll-fade-in ${featuresVisible ? 'visible' : ''}`}>
                        <Row>
                            <Col lg={8} className="mx-auto text-center section-header">
                                <h2 className="display-5 fw-bold mb-3">Why Choose Wanderly?</h2>
                                <p className="lead text-muted">
                                    Experience the future of travel planning with our intelligent features designed to make your journey unforgettable.
                                </p>
                            </Col>
                        </Row>
                        <Row className="g-4">
                            {features.map((feature, index) => (
                                <Col md={6} lg={4} key={index}>
                                    <Card className="h-100 border-0 feature-card">
                                        <Card.Body className="text-center p-4">
                                            <div className="feature-icon mb-4">
                                                <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 p-3 mb-3">
                                                    <i className={`${feature.icon} display-5 text-primary`}></i>
                                                </div>
                                            </div>
                                            <Card.Title className="h5 mb-3 fw-bold">{feature.title}</Card.Title>
                                            <Card.Text className="text-muted">
                                                {feature.description}
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>

                        {/* Stats Section */}
                        <Row className="mt-5 pt-5">
                            <Col lg={10} className="mx-auto">
                                <div className="bg-white rounded-4 shadow-lg p-4">
                                    <Row className="text-center">
                                        <Col md={3} className="mb-3">
                                            <div className="h2 fw-bold text-primary mb-1">10K+</div>
                                            <div className="text-muted">Happy Travelers</div>
                                        </Col>
                                        <Col md={3} className="mb-3">
                                            <div className="h2 fw-bold text-primary mb-1">50+</div>
                                            <div className="text-muted">Destinations</div>
                                        </Col>
                                        <Col md={3} className="mb-3">
                                            <div className="h2 fw-bold text-primary mb-1">95%</div>
                                            <div className="text-muted">Satisfaction Rate</div>
                                        </Col>
                                        <Col md={3} className="mb-3">
                                            <div className="h2 fw-bold text-primary mb-1">24/7</div>
                                            <div className="text-muted">AI Support</div>
                                        </Col>
                                    </Row>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>

            {/* Enhanced Testimonials Section */}
            <section className="py-5">
                <Container>
                    <div ref={testimonialsRef} className={`scroll-slide-left ${testimonialsVisible ? 'visible' : ''}`}>
                        <Row>
                            <Col lg={8} className="mx-auto text-center section-header">
                                <h2 className="display-5 fw-bold mb-3">What Our Users Say</h2>
                                <p className="lead text-muted">
                                    Join thousands of happy travelers who have discovered their perfect trips with us.
                                </p>
                            </Col>
                        </Row>
                        <Row className="g-4">
                            {testimonials.map((testimonial, index) => (
                                <Col md={4} key={index}>
                                    <Card className="h-100 border-0 testimonial-card">
                                        <Card.Body className="p-4">
                                            <div className="testimonial-rating mb-3">
                                                {[...Array(testimonial.rating)].map((_, i) => (
                                                    <i key={i} className="bi bi-star-fill text-warning"></i>
                                                ))}
                                            </div>
                                            <Card.Text className="mb-4 fst-italic">
                                                "{testimonial.text}"
                                            </Card.Text>
                                            <div className="d-flex align-items-center">
                                                <div className="testimonial-avatar">
                                                    {testimonial.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="fw-bold">{testimonial.name}</div>
                                                    <small className="text-muted">
                                                        <i className="bi bi-geo-alt me-1"></i>
                                                        {testimonial.location}
                                                    </small>
                                                </div>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>

                        {/* Trust Indicators */}
                        <Row className="mt-5 pt-4">
                            <Col lg={8} className="mx-auto text-center">
                                <div className="d-flex justify-content-center align-items-center flex-wrap gap-4">
                                    <div className="d-flex align-items-center text-muted">
                                        <i className="bi bi-shield-check me-2 text-success"></i>
                                        <span>Secure & Private</span>
                                    </div>
                                    <div className="d-flex align-items-center text-muted">
                                        <i className="bi bi-award me-2 text-warning"></i>
                                        <span>Award Winning</span>
                                    </div>
                                    <div className="d-flex align-items-center text-muted">
                                        <i className="bi bi-headset me-2 text-info"></i>
                                        <span>24/7 Support</span>
                                    </div>
                                    <div className="d-flex align-items-center text-muted">
                                        <i className="bi bi-lightning me-2 text-primary"></i>
                                        <span>Instant Results</span>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>

            {/* Enhanced CTA Section */}
            <section className="py-5 cta-section text-white">
                <Container>
                    <div className="cta-content">
                        <Row>
                            <Col lg={8} className="mx-auto text-center">
                                <h2 className="display-4 fw-bold mb-4">Ready to Start Your Adventure?</h2>
                                <p className="lead mb-5">
                                    Join thousands of travelers who trust Wanderly for their perfect getaways.
                                    Start planning your dream trip today - it's free and takes less than 5 minutes!
                                </p>

                                {!isAuthenticated ? (
                                    <div className="d-flex flex-column flex-md-row justify-content-center gap-3 mb-4">
                                        <Button
                                            as={Link}
                                            to="/login"
                                            variant="light"
                                            size="lg"
                                            className="px-5 py-3"
                                        >
                                            <i className="bi bi-google me-2"></i>
                                            Start Planning Now
                                        </Button>
                                        <Button
                                            variant="outline-light"
                                            size="lg"
                                            className="px-5 py-3"
                                            href="#features"
                                        >
                                            <i className="bi bi-info-circle me-2"></i>
                                            Learn More
                                        </Button>
                                    </div>
                                ) : (
                                    <Button
                                        as={Link}
                                        to="/dashboard"
                                        variant="light"
                                        size="lg"
                                        className="px-5 py-3 mb-4"
                                    >
                                        <i className="bi bi-speedometer2 me-2"></i>
                                        Go to Dashboard
                                    </Button>
                                )}

                                <div className="row mt-4">
                                    <div className="col-md-4 mb-3">
                                        <div className="d-flex align-items-center justify-content-center text-white-50">
                                            <i className="bi bi-check-circle-fill me-2 text-success"></i>
                                            <span>No credit card required</span>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <div className="d-flex align-items-center justify-content-center text-white-50">
                                            <i className="bi bi-check-circle-fill me-2 text-success"></i>
                                            <span>Free forever plan</span>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <div className="d-flex align-items-center justify-content-center text-white-50">
                                            <i className="bi bi-check-circle-fill me-2 text-success"></i>
                                            <span>Instant access</span>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </Container>
            </section>
        </div>
    );
};

export default LandingPage;
