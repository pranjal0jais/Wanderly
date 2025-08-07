import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { useState } from 'react';

const AuthDebug = () => {
    const { user, isAuthenticated, loading, login, logout, checkAuth } = useAuth();
    const [apiTest, setApiTest] = useState(null);

    const testApiCall = async () => {
        try {
            const response = await api.get('/user/view-user');
            setApiTest({ success: true, data: response.data });
        } catch (error) {
            setApiTest({ 
                success: false, 
                error: error.message, 
                status: error.response?.status,
                data: error.response?.data 
            });
        }
    };

    const testLogin = () => {
        console.log('Testing login...');
        login();
    };

    const testLogout = () => {
        console.log('Testing logout...');
        logout();
    };

    return (
        <Container className="py-4">
            <Row className="justify-content-center">
                <Col lg={8}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-info text-white">
                            <h4 className="mb-0">
                                <i className="bi bi-bug me-2"></i>
                                Authentication Debug
                            </h4>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <div className="mb-4">
                                <h5>Current Auth State</h5>
                                <Alert variant={isAuthenticated ? 'success' : 'warning'}>
                                    <strong>Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}<br/>
                                    <strong>Loading:</strong> {loading ? 'Yes' : 'No'}<br/>
                                    <strong>User:</strong> {user ? JSON.stringify(user, null, 2) : 'None'}
                                </Alert>
                            </div>

                            <div className="mb-4">
                                <h5>Actions</h5>
                                <div className="d-flex gap-2 mb-3">
                                    <Button variant="primary" onClick={testLogin}>
                                        Test Login
                                    </Button>
                                    <Button variant="danger" onClick={testLogout}>
                                        Test Logout
                                    </Button>
                                    <Button variant="info" onClick={checkAuth}>
                                        Check Auth
                                    </Button>
                                    <Button variant="secondary" onClick={testApiCall}>
                                        Test API Call
                                    </Button>
                                </div>
                            </div>

                            {apiTest && (
                                <div className="mb-4">
                                    <h5>API Test Result</h5>
                                    <Alert variant={apiTest.success ? 'success' : 'danger'}>
                                        <strong>Success:</strong> {apiTest.success ? 'Yes' : 'No'}<br/>
                                        {apiTest.success ? (
                                            <>
                                                <strong>Data:</strong> {JSON.stringify(apiTest.data, null, 2)}
                                            </>
                                        ) : (
                                            <>
                                                <strong>Error:</strong> {apiTest.error}<br/>
                                                <strong>Status:</strong> {apiTest.status}<br/>
                                                <strong>Response:</strong> {JSON.stringify(apiTest.data, null, 2)}
                                            </>
                                        )}
                                    </Alert>
                                </div>
                            )}

                            <div className="mb-4">
                                <h5>Backend URLs</h5>
                                <ul>
                                    <li><strong>Login:</strong> http://localhost:8080/oauth2/authorization/google</li>
                                    <li><strong>User Info:</strong> http://localhost:8080/api/user/view-user</li>
                                    <li><strong>Logout:</strong> http://localhost:8080/logout</li>
                                </ul>
                            </div>

                            <div className="mb-4">
                                <h5>Instructions</h5>
                                <ol>
                                    <li>Make sure your backend is running on http://localhost:8080</li>
                                    <li>Click "Test Login" to redirect to Google OAuth</li>
                                    <li>After successful login, you should be redirected back</li>
                                    <li>Click "Check Auth" to verify authentication status</li>
                                    <li>Click "Test Logout" to clear session</li>
                                </ol>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default AuthDebug;
