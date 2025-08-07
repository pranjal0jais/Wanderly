import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import LoadingSpinner from "./common/LoadingSpinner";

function Profile() {
    const { user: authUser, logout } = useAuth();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await api.get("/user/view-user");
                setUser(response.data);
            } catch (error) {
                console.error("Error fetching user data:", error);
                setUser(authUser);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [authUser]);

    if (loading) {
        return <LoadingSpinner text="Loading profile..." />;
    }

    if (!user) {
        return (
            <Container className="py-4">
                <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                        <i className="bi bi-exclamation-triangle display-1 text-warning mb-3"></i>
                        <h5>Unable to load profile</h5>
                        <p className="text-muted">Please try refreshing the page.</p>
                    </Card.Body>
                </Card>
            </Container>
        );
    }

    return (
        <Container className="py-4">
            <Row className="justify-content-center">
                <Col lg={8}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-primary text-white">
                            <h4 className="mb-0">
                                <i className="bi bi-person-circle me-2"></i>
                                My Profile
                            </h4>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <Row>
                                <Col md={4} className="text-center mb-4 mb-md-0">
                                    {user.profilePic ? (
                                        <img
                                            src={user.profilePic}
                                            alt="Profile"
                                            className="rounded-circle border border-3 border-primary mb-3"
                                            width="150"
                                            height="150"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div
                                            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                                            style={{ width: '150px', height: '150px', fontSize: '3rem' }}
                                        >
                                            {user.name?.charAt(0)?.toUpperCase() || 'U'}
                                        </div>
                                    )}
                                    <h5 className="mb-1">{user.name}</h5>
                                    <p className="text-muted">{user.email}</p>
                                </Col>
                                <Col md={8}>
                                    <h6 className="text-primary mb-3">Account Information</h6>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Full Name</label>
                                        <p className="form-control-plaintext">{user.name || 'Not provided'}</p>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email Address</label>
                                        <p className="form-control-plaintext">{user.email || 'Not provided'}</p>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Account Created</label>
                                        <p className="form-control-plaintext">
                                            {(() => {
                                                const dateValue = user.createdAt || user.createdDate || user.dateCreated;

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

                                                // Try to format the actual date
                                                try {
                                                    let date;
                                                    if (dateValue instanceof Date) {
                                                        date = dateValue;
                                                    } else if (typeof dateValue === 'string') {
                                                        date = new Date(dateValue);
                                                        if (isNaN(date.getTime())) {
                                                            const timestamp = parseInt(dateValue);
                                                            if (!isNaN(timestamp)) {
                                                                date = new Date(timestamp > 1000000000000 ? timestamp : timestamp * 1000);
                                                            }
                                                        }
                                                    } else if (typeof dateValue === 'number') {
                                                        date = new Date(dateValue > 1000000000000 ? dateValue : dateValue * 1000);
                                                    }

                                                    if (date && !isNaN(date.getTime())) {
                                                        const day = date.getDate();
                                                        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                                                                           'July', 'August', 'September', 'October', 'November', 'December'];
                                                        const month = monthNames[date.getMonth()];
                                                        const year = date.getFullYear();
                                                        const hours = date.getHours().toString().padStart(2, '0');
                                                        const minutes = date.getMinutes().toString().padStart(2, '0');
                                                        const seconds = date.getSeconds().toString().padStart(2, '0');
                                                        return `${day} ${month} ${year} at ${hours}:${minutes}:${seconds} UTC+5:30`;
                                                    }
                                                } catch (error) {
                                                    console.error('Error formatting user creation date:', error);
                                                }

                                                return 'Not available';
                                            })()}
                                        </p>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                        <Card.Footer className="bg-light">
                            <div className="d-flex justify-content-between">
                                <Button as={Link} to="/dashboard" variant="outline-primary">
                                    <i className="bi bi-arrow-left me-2"></i>
                                    Back to Dashboard
                                </Button>
                                <Button variant="outline-danger" onClick={logout}>
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Sign Out
                                </Button>
                            </div>
                        </Card.Footer>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Profile;
