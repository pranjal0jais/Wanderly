import { Navbar, Nav, Container, NavDropdown, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AppNavbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <Navbar
            expand="lg"
            className="shadow-lg sticky-top"
            style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderBottom: '1px solid rgba(102, 126, 234, 0.1)'
            }}
        >
            <Container>
                <Navbar.Brand
                    as={Link}
                    to="/"
                    className="fw-bold"
                    style={{
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: '1.5rem'
                    }}
                >
                    <i className="bi bi-airplane me-2" style={{color: '#667eea'}}></i>
                    Wanderly
                </Navbar.Brand>
                
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        {isAuthenticated && (
                            <>
                                <Nav.Link
                                    as={Link}
                                    to="/dashboard"
                                    className={`nav-link-enhanced ${isActive('/dashboard') ? 'active fw-semibold' : ''}`}
                                    style={{
                                        borderRadius: '10px',
                                        margin: '0 0.25rem',
                                        padding: '0.5rem 1rem',
                                        transition: 'all 0.3s ease',
                                        color: isActive('/dashboard') ? '#667eea' : '#4a5568'
                                    }}
                                >
                                    <i className="bi bi-speedometer2 me-1"></i>
                                    Dashboard
                                </Nav.Link>
                                <Nav.Link
                                    as={Link}
                                    to="/create"
                                    className={`nav-link-enhanced ${isActive('/create') ? 'active fw-semibold' : ''}`}
                                    style={{
                                        borderRadius: '10px',
                                        margin: '0 0.25rem',
                                        padding: '0.5rem 1rem',
                                        transition: 'all 0.3s ease',
                                        color: isActive('/create') ? '#667eea' : '#4a5568'
                                    }}
                                >
                                    <i className="bi bi-plus-circle me-1"></i>
                                    Create Trip
                                </Nav.Link>
                                <Nav.Link
                                    as={Link}
                                    to="/trips"
                                    className={`nav-link-enhanced ${isActive('/trips') ? 'active fw-semibold' : ''}`}
                                    style={{
                                        borderRadius: '10px',
                                        margin: '0 0.25rem',
                                        padding: '0.5rem 1rem',
                                        transition: 'all 0.3s ease',
                                        color: isActive('/trips') ? '#667eea' : '#4a5568'
                                    }}
                                >
                                    <i className="bi bi-list-ul me-1"></i>
                                    My Trips
                                </Nav.Link>
                            </>
                        )}
                    </Nav>
                    
                    <Nav>
                        {isAuthenticated ? (
                            <NavDropdown 
                                title={
                                    <span>
                                        {user?.profilePic && (
                                            <img 
                                                src={user.profilePic} 
                                                alt="Profile" 
                                                className="rounded-circle me-2"
                                                width="24"
                                                height="24"
                                            />
                                        )}
                                        {user?.name || 'User'}
                                    </span>
                                } 
                                id="user-dropdown"
                                align="end"
                            >
                                <NavDropdown.Item as={Link} to="/profile">
                                    <i className="bi bi-person me-2"></i>
                                    Profile
                                </NavDropdown.Item>
                                <NavDropdown.Divider />
                                <NavDropdown.Item onClick={logout}>
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Logout
                                </NavDropdown.Item>
                            </NavDropdown>
                        ) : (
                            <Button variant="primary" as={Link} to="/login">
                                <i className="bi bi-google me-2"></i>
                                Login with Google
                            </Button>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;
