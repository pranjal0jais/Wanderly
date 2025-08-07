import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import AppNavbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import AuthGuard from "./components/auth/AuthGuard";
import OAuthCallback from "./components/auth/OAuthCallback";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import AuthDebug from "./pages/AuthDebug";
import TripForm from "./components/TripForm";
import TripList from "./components/TripList";
import TripDetails from "./components/TripDetails";
import Profile from "./components/Profile";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/custom.css';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <div className="d-flex flex-column min-vh-100">
                    <AppNavbar />

                    <main className="flex-grow-1">
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/auth-debug" element={<AuthDebug />} />

                            {/* OAuth2 Callback Handler */}
                            <Route path="/oauth2/callback" element={<OAuthCallback />} />

                            {/* Protected Routes */}
                            <Route path="/dashboard" element={
                                <AuthGuard>
                                    <Dashboard />
                                </AuthGuard>
                            } />
                            <Route path="/create" element={
                                <AuthGuard>
                                    <TripForm />
                                </AuthGuard>
                            } />
                            <Route path="/trips" element={
                                <AuthGuard>
                                    <TripList />
                                </AuthGuard>
                            } />
                            <Route path="/trip/:id" element={
                                <AuthGuard>
                                    <TripDetails />
                                </AuthGuard>
                            } />
                            <Route path="/profile" element={
                                <AuthGuard>
                                    <Profile />
                                </AuthGuard>
                            } />

                            {/* Catch all route */}
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </main>

                    <Footer />
                </div>

                {/* Toast Notifications */}
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: '#363636',
                            color: '#fff',
                        },
                        success: {
                            duration: 3000,
                            theme: {
                                primary: 'green',
                                secondary: 'black',
                            },
                        },
                        error: {
                            duration: 4000,
                            theme: {
                                primary: 'red',
                                secondary: 'black',
                            },
                        },
                    }}
                />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
