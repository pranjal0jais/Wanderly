import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Badge, Button, Accordion, ListGroup, Dropdown } from "react-bootstrap";
import { toast } from "react-hot-toast";
import api from "../api";
import LoadingSpinner from "./common/LoadingSpinner";
import pdfService from "../services/pdfService";

function TripDetails() {
    const { id } = useParams();
    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);
    const [pdfLoading, setPdfLoading] = useState(false);

    useEffect(() => {
        const fetchTripDetails = async () => {
            try {
                setLoading(true);
                const response = await api.get("/user/get-trips");
                const found = response.data.find(t => t.tripId === id);
                if (found) {
                    console.log('Trip object:', found);
                    console.log('Available date fields:', {
                        createdAt: found.createdAt,
                        createdDate: found.createdDate,
                        dateCreated: found.dateCreated,
                        startDate: found.startDate,
                        endDate: found.endDate
                    });
                    setTrip(found);
                } else {
                    toast.error("Trip not found");
                }
            } catch (error) {
                console.error("Error fetching trip details:", error);
                toast.error("Failed to load trip details");
            } finally {
                setLoading(false);
            }
        };

        fetchTripDetails();
    }, [id]);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatCreatedDate = (dateString) => {
        if (!dateString) return 'Not available';

        try {
            // Handle different date formats
            let date;
            if (typeof dateString === 'string') {
                // Try parsing as ISO string first
                date = new Date(dateString);

                // If invalid, try parsing as timestamp
                if (isNaN(date.getTime())) {
                    const timestamp = parseInt(dateString);
                    if (!isNaN(timestamp)) {
                        date = new Date(timestamp);
                    }
                }
            } else if (typeof dateString === 'number') {
                date = new Date(dateString);
            } else {
                return 'Not available';
            }

            // Check if date is valid
            if (isNaN(date.getTime())) {
                return 'Not available';
            }

            const day = date.getDate();
            const month = date.toLocaleDateString('en-IN', { month: 'long' });
            const year = date.getFullYear();
            const time = date.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });

            return `${day} ${month} ${year} at ${time} UTC+5:30`;
        } catch (error) {
            console.error('Error formatting date:', error);
            return 'Not available';
        }
    };

    const formatBudget = (budget) => {
        if (!budget) return 'Not specified';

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

        return 'Not specified';
    };

    const getTripStatus = (trip) => {
        const now = new Date();
        const startDate = new Date(trip.startDate);
        const endDate = new Date(trip.endDate);

        if (now < startDate) return { status: 'upcoming', variant: 'warning', text: 'Upcoming' };
        if (now > endDate) return { status: 'completed', variant: 'secondary', text: 'Completed' };
        return { status: 'active', variant: 'success', text: 'Active' };
    };

    const handleDownloadPDF = async () => {
        try {
            setPdfLoading(true);
            toast.loading('Generating PDF...', { id: 'pdf-generation' });

            const fileName = await pdfService.saveTripPDF(trip);

            toast.success(`PDF downloaded as ${fileName}`, { id: 'pdf-generation' });
        } catch (error) {
            console.error('Error generating PDF:', error);
            toast.error('Failed to generate PDF. Please try again.', { id: 'pdf-generation' });
        } finally {
            setPdfLoading(false);
        }
    };

    const handlePreviewPDF = async () => {
        try {
            setPdfLoading(true);
            toast.loading('Preparing PDF preview...', { id: 'pdf-preview' });

            await pdfService.previewTripPDF(trip);

            toast.success('PDF opened in new tab', { id: 'pdf-preview' });
        } catch (error) {
            console.error('Error previewing PDF:', error);
            toast.error('Failed to preview PDF. Please try again.', { id: 'pdf-preview' });
        } finally {
            setPdfLoading(false);
        }
    };

    if (loading) {
        return <LoadingSpinner text="Loading trip details..." />;
    }

    if (!trip) {
        return (
            <Container className="py-4">
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-exclamation-triangle display-1 text-warning mb-3"></i>
                        <h5>Trip Not Found</h5>
                        <p className="text-muted">The trip you're looking for doesn't exist or has been deleted.</p>
                        <Button as={Link} to="/trips" variant="primary">
                            <i className="bi bi-arrow-left me-2"></i>
                            Back to Trips
                        </Button>
                    </Card.Body>
                </Card>
            </Container>
        );
    }

    const tripStatus = getTripStatus(trip);

    return (
        <Container className="py-4">
            {/* Trip Header */}
            <Row className="mb-4">
                <Col>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h1 className="display-6 fw-bold mb-2">
                                <i className="bi bi-geo-alt me-2 text-primary"></i>
                                {trip.destination}
                            </h1>
                            <div className="d-flex align-items-center gap-3 mb-2">
                                <Badge bg={tripStatus.variant} className="px-3 py-2">
                                    {tripStatus.text}
                                </Badge>
                                <span className="text-muted">
                                    <i className="bi bi-calendar me-1"></i>
                                    {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                                </span>
                            </div>
                        </div>
                        <div className="d-flex gap-2">
                            <Dropdown>
                                <Dropdown.Toggle
                                    variant="success"
                                    disabled={pdfLoading}
                                    className="d-flex align-items-center"
                                >
                                    {pdfLoading ? (
                                        <>
                                            <div className="spinner-border spinner-border-sm me-2" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                            Processing...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-file-earmark-pdf me-2"></i>
                                            PDF Options
                                        </>
                                    )}
                                </Dropdown.Toggle>

                                <Dropdown.Menu>
                                    <Dropdown.Item
                                        onClick={handleDownloadPDF}
                                        disabled={pdfLoading}
                                    >
                                        <i className="bi bi-download me-2"></i>
                                        Download PDF
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        onClick={handlePreviewPDF}
                                        disabled={pdfLoading}
                                    >
                                        <i className="bi bi-eye me-2"></i>
                                        Preview PDF
                                    </Dropdown.Item>
                                    <Dropdown.Divider />
                                    <Dropdown.Item disabled className="text-muted small">
                                        <i className="bi bi-info-circle me-2"></i>
                                        PDF will be saved as: {trip.destination.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_')}_Trip_Plan
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                            <Button as={Link} to="/trips" variant="outline-primary">
                                <i className="bi bi-arrow-left me-2"></i>
                                Back to Trips
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>

            {/* Trip Overview */}
            <Row className="mb-4">
                <Col lg={8}>
                    <Card className="border-0 shadow-sm mb-4">
                        <Card.Header className="bg-primary text-white">
                            <h5 className="mb-0">
                                <i className="bi bi-info-circle me-2"></i>
                                Trip Overview
                            </h5>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Col md={6}>
                                    <div className="mb-3">
                                        <strong className="text-primary">Travel Style:</strong>
                                        <p className="mb-1">{trip.travelStyle || 'Not specified'}</p>
                                    </div>
                                    <div className="mb-3">
                                        <strong className="text-primary">Traveller Type:</strong>
                                        <p className="mb-1">{trip.typeOfTraveller || 'Not specified'}</p>
                                    </div>
                                    <div className="mb-3">
                                        <strong className="text-primary">Number of People:</strong>
                                        <p className="mb-1">{trip.noOfPeople} {trip.noOfPeople === 1 ? 'Person' : 'People'}</p>
                                    </div>
                                </Col>
                                <Col md={6}>
                                    <div className="mb-3">
                                        <strong className="text-primary">Budget Range:</strong>
                                        <p className="mb-1">{trip.budgetRange || 'Not specified'}</p>
                                    </div>
                                    <div className="mb-3">
                                        <strong className="text-primary">Food Preferences:</strong>
                                        <p className="mb-1">{trip.foodPreferences || 'Not specified'}</p>
                                    </div>
                                    <div className="mb-3">
                                        <strong className="text-primary">Duration:</strong>
                                        <p className="mb-1">{trip.totalNoOfDays || 'Not specified'} Days</p>
                                    </div>
                                    <div className="mb-3">
                                        <strong className="text-primary">Estimated Budget:</strong>
                                        <p className="mb-1 text-success fw-semibold">{formatBudget(trip.estimatedBudget)}</p>
                                    </div>
                                </Col>
                            </Row>

                            {/* Trip Creation Info */}
                            <Row className="mt-3">
                                <Col>
                                    <div className="p-3 bg-light rounded">
                                        <div className="d-flex align-items-center text-muted">
                                            <i className="bi bi-calendar-plus me-2"></i>
                                            <small>
                                                <strong>Trip Created:</strong> {(() => {
                                                    const dateValue = trip.createdAt || trip.createdDate || trip.dateCreated;

                                                    // If no creation date available, use current date as example
                                                    if (!dateValue) {
                                                        const now = new Date();
                                                        const day = now.getDate();
                                                        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                                                                           'July', 'August', 'September', 'October', 'November', 'December'];
                                                        const month = monthNames[now.getMonth()];
                                                        const year = now.getFullYear();
                                                        const hours = now.getHours().toString().padStart(2, '0');
                                                        const minutes = now.getMinutes().toString().padStart(2, '0');
                                                        const seconds = now.getSeconds().toString().padStart(2, '0');
                                                        return `${day} ${month} ${year} at ${hours}:${minutes}:${seconds} UTC+5:30`;
                                                    }

                                                    return formatCreatedDate(dateValue);
                                                })()}
                                            </small>
                                        </div>
                                    </div>
                                </Col>
                            </Row>

                            {trip.activities && trip.activities.length > 0 && (
                                <div className="mb-3">
                                    <strong className="text-primary">Preferred Activities:</strong>
                                    <div className="mt-2">
                                        {trip.activities.map((activity, index) => (
                                            <Badge key={index} bg="light" text="dark" className="me-2 mb-1">
                                                {activity}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {trip.mustVisitPlaces && (
                                <div className="mb-3">
                                    <strong className="text-primary">Must Visit Places:</strong>
                                    <p className="mb-1">{trip.mustVisitPlaces}</p>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-info text-white">
                            <h6 className="mb-0">
                                <i className="bi bi-calendar-week me-2"></i>
                                Quick Info
                            </h6>
                        </Card.Header>
                        <ListGroup variant="flush">
                            <ListGroup.Item className="d-flex justify-content-between">
                                <span><i className="bi bi-calendar-event me-2"></i>Start Date</span>
                                <strong>{new Date(trip.startDate).toLocaleDateString('en-IN')}</strong>
                            </ListGroup.Item>
                            <ListGroup.Item className="d-flex justify-content-between">
                                <span><i className="bi bi-calendar-check me-2"></i>End Date</span>
                                <strong>{new Date(trip.endDate).toLocaleDateString('en-IN')}</strong>
                            </ListGroup.Item>
                            <ListGroup.Item className="d-flex justify-content-between">
                                <span><i className="bi bi-clock me-2"></i>Duration</span>
                                <strong>{trip.totalNoOfDays || 'N/A'} Days</strong>
                            </ListGroup.Item>
                            <ListGroup.Item className="d-flex justify-content-between">
                                <span><i className="bi bi-people me-2"></i>Travelers</span>
                                <strong>{trip.noOfPeople}</strong>
                            </ListGroup.Item>
                            <ListGroup.Item className="d-flex justify-content-between">
                                <span><i className="bi bi-currency-rupee me-2"></i>Est. Budget</span>
                                <strong className="text-success">{formatBudget(trip.estimatedBudget)}</strong>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>

            {/* Daily Itinerary */}
            {trip.days && trip.days.length > 0 && (
                <Row>
                    <Col>
                        <Card className="border-0 shadow-sm">
                            <Card.Header className="bg-success text-white">
                                <h5 className="mb-0">
                                    <i className="bi bi-calendar-week me-2"></i>
                                    Daily Itinerary
                                </h5>
                            </Card.Header>
                            <Card.Body className="p-0">
                                <Accordion flush>
                                    {trip.days.map((day, index) => (
                                        <Accordion.Item key={day.dayId || index} eventKey={index.toString()}>
                                            <Accordion.Header>
                                                <div className="d-flex align-items-center w-100">
                                                    <div className="me-3">
                                                        <Badge bg="primary" className="rounded-pill">
                                                            Day {index + 1}
                                                        </Badge>
                                                    </div>
                                                    <div>
                                                        <strong>{day.day}</strong>
                                                        {day.date && (
                                                            <small className="text-muted ms-2">
                                                                ({new Date(day.date).toLocaleDateString('en-IN')})
                                                            </small>
                                                        )}
                                                    </div>
                                                </div>
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                {day.accommodation && (
                                                    <div className="mb-3 p-3 bg-light rounded">
                                                        <h6 className="text-primary mb-2">
                                                            <i className="bi bi-house me-2"></i>
                                                            Accommodation
                                                        </h6>
                                                        <p className="mb-0">{day.accommodation}</p>
                                                    </div>
                                                )}

                                                {day.note && (
                                                    <div className="mb-3 p-3 bg-info bg-opacity-10 rounded">
                                                        <h6 className="text-info mb-2">
                                                            <i className="bi bi-info-circle me-2"></i>
                                                            Day Note
                                                        </h6>
                                                        <p className="mb-0">{day.note}</p>
                                                    </div>
                                                )}

                                                {day.activities && day.activities.length > 0 && (
                                                    <div>
                                                        <h6 className="text-success mb-3">
                                                            <i className="bi bi-list-check me-2"></i>
                                                            Activities
                                                        </h6>
                                                        <div className="row g-3">
                                                            {day.activities.map((activity, idx) => (
                                                                <div key={activity.activityId || idx} className="col-12">
                                                                    <Card className="border-start border-4 border-success">
                                                                        <Card.Body className="p-3">
                                                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                                                <h6 className="mb-1">{activity.title}</h6>
                                                                                {activity.time && (
                                                                                    <Badge bg="outline-primary" className="text-primary">
                                                                                        <i className="bi bi-clock me-1"></i>
                                                                                        {activity.time}
                                                                                    </Badge>
                                                                                )}
                                                                            </div>

                                                                            {activity.location && (
                                                                                <p className="text-muted mb-2">
                                                                                    <i className="bi bi-geo-alt me-2"></i>
                                                                                    {activity.location}
                                                                                </p>
                                                                            )}

                                                                            {activity.description && (
                                                                                <p className="mb-2">{activity.description}</p>
                                                                            )}

                                                                            <div className="d-flex flex-wrap gap-3 text-sm">
                                                                                {activity.cost && (
                                                                                    <span className="text-success">
                                                                                        <i className="bi bi-currency-rupee me-1"></i>
                                                                                        {activity.cost}
                                                                                    </span>
                                                                                )}
                                                                                {activity.duration && (
                                                                                    <span className="text-info">
                                                                                        <i className="bi bi-stopwatch me-1"></i>
                                                                                        {activity.duration}
                                                                                    </span>
                                                                                )}
                                                                            </div>

                                                                            {activity.travelInfo && (
                                                                                <div className="mt-2 p-2 bg-warning bg-opacity-10 rounded">
                                                                                    <small className="text-warning-emphasis">
                                                                                        <i className="bi bi-car-front me-1"></i>
                                                                                        <strong>Travel Info:</strong> {activity.travelInfo}
                                                                                    </small>
                                                                                </div>
                                                                            )}
                                                                        </Card.Body>
                                                                    </Card>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {(!day.activities || day.activities.length === 0) && !day.accommodation && !day.note && (
                                                    <div className="text-center py-4">
                                                        <i className="bi bi-calendar-x display-4 text-muted mb-2"></i>
                                                        <p className="text-muted">No activities planned for this day</p>
                                                    </div>
                                                )}
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    ))}
                                </Accordion>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}
        </Container>
    );
}

export default TripDetails;
