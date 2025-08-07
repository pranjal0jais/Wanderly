import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Badge, Modal } from "react-bootstrap";
import { toast } from "react-hot-toast";
import api from "../api";
import LoadingSpinner from "./common/LoadingSpinner";

function TripList() {
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [tripToDelete, setTripToDelete] = useState(null);

    const fetchTrips = async () => {
        try {
            setLoading(true);
            const response = await api.get("/user/get-trips");
            setTrips(response.data || []);
        } catch (error) {
            console.error("Error loading trips:", error);
            toast.error("Failed to load trips");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteClick = (trip) => {
        setTripToDelete(trip);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!tripToDelete) return;

        try {
            await api.delete(`/trips/delete/${tripToDelete.tripId}`);
            toast.success("Trip deleted successfully");
            fetchTrips();
        } catch (error) {
            console.error("Error deleting trip:", error);
            toast.error("Failed to delete trip");
        } finally {
            setShowDeleteModal(false);
            setTripToDelete(null);
        }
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

    useEffect(() => {
        fetchTrips();
    }, []);

    if (loading) {
        return <LoadingSpinner text="Loading your trips..." />;
    }

    return (
        <Container className="py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">
                    <i className="bi bi-suitcase-lg me-2"></i>
                    My Trips
                </h2>
                <Button as={Link} to="/create" variant="primary">
                    <i className="bi bi-plus-circle me-2"></i>
                    Create New Trip
                </Button>
            </div>

            {trips.length === 0 ? (
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-suitcase display-1 text-muted mb-3"></i>
                        <h5 className="text-muted">No trips found</h5>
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
                    {trips.map((trip) => {
                        const tripStatus = getTripStatus(trip);
                        return (
                            <Col md={6} lg={4} key={trip.tripId} className="mb-4">
                                <Card className="border-0 shadow-sm h-100 trip-card">
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <h5 className="card-title mb-0">{trip.destination}</h5>
                                            <Badge bg={tripStatus.variant} className="text-capitalize">
                                                {tripStatus.status}
                                            </Badge>
                                        </div>

                                        <div className="mb-3">
                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-calendar me-2"></i>
                                                {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                                            </p>
                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-people me-2"></i>
                                                {trip.noOfPeople} {trip.noOfPeople === 1 ? 'Person' : 'People'}
                                            </p>
                                            {trip.totalNoOfDays && (
                                                <p className="text-muted small mb-1">
                                                    <i className="bi bi-clock me-2"></i>
                                                    {trip.totalNoOfDays} Days
                                                </p>
                                            )}
                                            {formatBudget(trip.estimatedBudget) && (
                                                <p className="text-success small mb-0 fw-semibold">
                                                    <i className="bi bi-currency-rupee me-2"></i>
                                                    {formatBudget(trip.estimatedBudget)}
                                                </p>
                                            )}
                                        </div>

                                        <div className="d-flex gap-2">
                                            <Button
                                                as={Link}
                                                to={`/trip/${trip.tripId}`}
                                                variant="primary"
                                                size="sm"
                                                className="flex-grow-1"
                                            >
                                                <i className="bi bi-eye me-1"></i>
                                                View Details
                                            </Button>
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => handleDeleteClick(trip)}
                                            >
                                                <i className="bi bi-trash"></i>
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            )}

            {/* Delete Confirmation Modal */}
            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Are you sure you want to delete the trip to <strong>{tripToDelete?.destination}</strong>?</p>
                    <p className="text-muted small">This action cannot be undone.</p>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        <i className="bi bi-trash me-2"></i>
                        Delete Trip
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}

export default TripList;
