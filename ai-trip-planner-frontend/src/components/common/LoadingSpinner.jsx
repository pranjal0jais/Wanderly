import { Spinner } from 'react-bootstrap';

const LoadingSpinner = ({ size = 'md', text = 'Loading...', center = true }) => {
    const spinnerSize = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : undefined;
    
    const content = (
        <div className="d-flex align-items-center">
            <Spinner 
                animation="border" 
                variant="primary" 
                size={spinnerSize}
                className="me-2"
            />
            <span>{text}</span>
        </div>
    );

    if (center) {
        return (
            <div className="d-flex justify-content-center align-items-center py-5">
                {content}
            </div>
        );
    }

    return content;
};

export default LoadingSpinner;
