import { Container } from 'react-bootstrap';

const Footer = () => {
    return (
        <footer className="bg-light py-4 mt-auto">
            <Container>
                <div className="text-center">
                    <p className="mb-0 text-muted">
                        &copy; {new Date().getFullYear()} Wanderly. All rights reserved.
                    </p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
