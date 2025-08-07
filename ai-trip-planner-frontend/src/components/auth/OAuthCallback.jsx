import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';

const OAuthCallback = () => {
    const navigate = useNavigate();
    const { checkAuth } = useAuth();

    useEffect(() => {
        const handleCallback = async () => {
            try {
                // Wait a moment for the backend to process the OAuth callback
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Check authentication status
                await checkAuth();
                
                // Redirect to dashboard
                navigate('/dashboard', { replace: true });
            } catch (error) {
                console.error('OAuth callback error:', error);
                // Redirect to login on error
                navigate('/login', { replace: true });
            }
        };

        handleCallback();
    }, [checkAuth, navigate]);

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center">
            <div className="text-center">
                <LoadingSpinner text="Completing login..." />
                <p className="text-muted mt-3">Please wait while we complete your login...</p>
            </div>
        </div>
    );
};

export default OAuthCallback;
