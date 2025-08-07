import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Dashboard = () => {
    const { user } = useAuth();
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalTrips: 0,
        upcomingTrips: 0,
        completedTrips: 0,
        totalDestinations: 0
    });

    useEffect(() => {
        fetchTrips();
    }, []);

    const fetchTrips = async () => {
        try {
            setLoading(true);
            const response = await api.get('/user/get-trips');
            const tripsData = response.data || [];
            setTrips(tripsData);
            
            // Calculate stats
            const now = new Date();
            const upcoming = tripsData.filter(trip => new Date(trip.startDate) > now);
            const completed = tripsData.filter(trip => new Date(trip.endDate) < now);
            const destinations = new Set(tripsData.map(trip => trip.destination));
            
            setStats({
                totalTrips: tripsData.length,
                upcomingTrips: upcoming.length,
                completedTrips: completed.length,
                totalDestinations: destinations.size
            });
        } catch (error) {
            console.error('Error fetching trips:', error);
        } finally {
            setLoading(false);
        }
    };

    const getTimeOfDayGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const getTripStatus = (trip) => {
        const now = new Date();
        const startDate = new Date(trip.startDate);
        const endDate = new Date(trip.endDate);
        
        if (now < startDate) return { status: 'upcoming', variant: 'warning' };
        if (now > endDate) return { status: 'completed', variant: 'secondary' };
        return { status: 'active', variant: 'success' };
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const formatBudget = (budget) => {
        if (!budget) return null;

        // If budget is already a number, format it
        if (typeof budget === 'number') {
            return `₹${budget.toLocaleString('en-IN')}`;
        }

        // If budget is a string, check if it already has rupee symbol
        if (typeof budget === 'string') {
            if (budget.includes('₹')) {
                return budget;
            }
            // Try to parse as number and format
            const numericBudget = parseFloat(budget.replace(/[^\d.-]/g, ''));
            if (!isNaN(numericBudget)) {
                return `₹${numericBudget.toLocaleString('en-IN')}`;
            }
            return budget;
        }

        return null;
    };

    if (loading) {
        return <LoadingSpinner text="Loading your dashboard..." />;
    }

    return (
        <div className="min-vh-100">
            <Container className="py-4">
                {/* Enhanced Welcome Section */}
                <div className="welcome-section mb-5">
                    <Row className="align-items-center">
                        <Col>
                            <h1 className="display-6 fw-bold text-white mb-3">
                                {getTimeOfDayGreeting()}, {user?.name?.split(' ')[0] || 'Traveler'}! ✈️
                            </h1>
                            <p className="text-white-50 mb-0 fs-5">
                                Ready to plan your next adventure? Let's make it unforgettable!
                            </p>
                        </Col>
                        <Col xs="auto">
                            {user?.profilePic && (
                                <div className="position-relative">
                                    <img
                                        src={user.profilePic}
                                        alt="Profile"
                                        className="rounded-circle border border-4 border-white shadow-lg"
                                        width="100"
                                        height="100"
                                        style={{
                                            objectFit: 'cover',
                                            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.2))'
                                        }}
                                    />
                                    <div className="position-absolute bottom-0 end-0 bg-success rounded-circle border border-3 border-white"
                                         style={{width: '24px', height: '24px'}}></div>
                                </div>
                            )}
                        </Col>
                    </Row>
                </div>

                {/* Enhanced Stats Section */}
                <div className="stats-grid mb-5">
                    <div className="stat-card">
                        <i className="bi bi-suitcase stat-icon"></i>
                        <span className="stat-number">{stats.totalTrips}</span>
                        <div className="stat-label">Total Trips</div>
                    </div>
                    <div className="stat-card">
                        <i className="bi bi-calendar-check stat-icon" style={{color: '#f6ad55'}}></i>
                        <span className="stat-number" style={{color: '#f6ad55'}}>{stats.upcomingTrips}</span>
                        <div className="stat-label">Upcoming</div>
                    </div>
                    <div className="stat-card">
                        <i className="bi bi-check-circle stat-icon" style={{color: '#48bb78'}}></i>
                        <span className="stat-number" style={{color: '#48bb78'}}>{stats.completedTrips}</span>
                        <div className="stat-label">Completed</div>
                    </div>
                    <div className="stat-card">
                        <i className="bi bi-geo-alt stat-icon" style={{color: '#4299e1'}}></i>
                        <span className="stat-number" style={{color: '#4299e1'}}>{stats.totalDestinations}</span>
                        <div className="stat-label">Destinations</div>
                    </div>
                </div>

                {/* Quick Actions */}
                <Row className="mb-4">
                    <Col>
                        <Card className="border-0 shadow-sm">
                            <Card.Body>
                                <h5 className="card-title mb-3">
                                    <i className="bi bi-lightning me-2"></i>
                                    Quick Actions
                                </h5>
                                <div className="d-flex flex-wrap gap-2">
                                    <Button as={Link} to="/create" variant="primary">
                                        <i className="bi bi-plus-circle me-2"></i>
                                        Plan New Trip
                                    </Button>
                                    <Button as={Link} to="/trips" variant="outline-primary">
                                        <i className="bi bi-list-ul me-2"></i>
                                        View All Trips
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Recent Trips */}
                <Row>
                    <Col>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">
                                <i className="bi bi-clock-history me-2"></i>
                                Recent Trips
                            </h5>
                            {trips.length > 3 && (
                                <Button as={Link} to="/trips" variant="link" className="p-0">
                                    View All <i className="bi bi-arrow-right"></i>
                                </Button>
                            )}
                        </div>

                        {trips.length === 0 ? (
                            <Card className="border-0 shadow-sm">
                                <Card.Body className="text-center py-5">
                                    <i className="bi bi-suitcase display-1 text-muted mb-3"></i>
                                    <h5 className="text-muted">No trips yet</h5>
                                    <p className="text-muted mb-3">
                                        Start planning your first adventure with our AI-powered trip planner!
                                    </p>
                                    <Button as={Link} to="/create" variant="primary">
                                        <i className="bi bi-plus-circle me-2"></i>
                                        Create Your First Trip
                                    </Button>
                                </Card.Body>
                            </Card>
                        ) : (
                            <Row>
                                {trips.slice(0, 3).map((trip) => {
                                    const tripStatus = getTripStatus(trip);
                                    return (
                                        <Col md={4} key={trip.tripId} className="mb-3">
                                            <Card className="border-0 shadow-sm h-100 trip-card">
                                                <Card.Body>
                                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                                        <h6 className="card-title mb-0">{trip.destination}</h6>
                                                        <Badge bg={tripStatus.variant} className="text-capitalize">
                                                            {tripStatus.status}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-muted small mb-2">
                                                        <i className="bi bi-calendar me-1"></i>
                                                        {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                                                    </p>
                                                    <p className="text-muted small mb-2">
                                                        <i className="bi bi-people me-1"></i>
                                                        {trip.noOfPeople} {trip.noOfPeople === 1 ? 'Person' : 'People'}
                                                    </p>
                                                    {formatBudget(trip.estimatedBudget) && (
                                                        <p className="text-success small mb-3 fw-semibold">
                                                            <i className="bi bi-currency-rupee me-1"></i>
                                                            {formatBudget(trip.estimatedBudget)}
                                                        </p>
                                                    )}
                                                    <Button
                                                        as={Link}
                                                        to={`/trip/${trip.tripId}`}
                                                        variant="outline-primary"
                                                        size="sm"
                                                    >
                                                        View Details
                                                    </Button>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    );
                                })}
                            </Row>
                        )}
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Dashboard;
