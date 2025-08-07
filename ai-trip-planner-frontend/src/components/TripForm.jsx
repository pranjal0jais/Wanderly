import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button, ProgressBar, Badge } from "react-bootstrap";
import { toast } from "react-hot-toast";
import api from "../api";

function TripForm() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        destination: "",
        startDate: "",
        endDate: "",
        totalNoOfDays: "",
        noOfPeople: 1,
        typeOfTraveller: "",
        travelStyle: [],
        activities: "",
        foodPreferences: "",
        budgetRange: "",
        accommodationType: "",
        mustVisitPlaces: "",
        avoid: ""
    });

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const totalSteps = 4;

    const stepTitles = {
        1: "Basic Information",
        2: "Travel Preferences",
        3: "Budget & Accommodation",
        4: "Activities & Interests"
    };

    const validateStep = (step) => {
        const newErrors = {};

        switch (step) {
            case 1: // Basic Information
                if (!formData.destination.trim()) {
                    newErrors.destination = "Destination is required";
                }

                if (!formData.startDate) {
                    newErrors.startDate = "Start date is required";
                }

                if (!formData.endDate) {
                    newErrors.endDate = "End date is required";
                }

                if (formData.startDate && formData.endDate && new Date(formData.startDate) >= new Date(formData.endDate)) {
                    newErrors.endDate = "End date must be after start date";
                }

                // Prevent past dates
                const today = new Date().toISOString().split('T')[0];
                if (formData.startDate && formData.startDate < today) {
                    newErrors.startDate = "Start date cannot be in the past";
                }

                if (!formData.noOfPeople || formData.noOfPeople < 1) {
                    newErrors.noOfPeople = "Number of people must be at least 1";
                }
                break;

            case 2: // Travel Preferences
                if (!formData.typeOfTraveller) {
                    newErrors.typeOfTraveller = "Traveller type is required";
                }
                break;

            case 3: // Budget & Accommodation
                if (!formData.budgetRange) {
                    newErrors.budgetRange = "Budget range is required";
                }
                break;

            case 4: // Activities & Interests - Optional fields
                // No required fields in this step
                break;

            default:
                break;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateForm = () => {
        // Validate all steps for final submission
        let allValid = true;
        for (let step = 1; step <= totalSteps; step++) {
            if (!validateStep(step)) {
                allValid = false;
            }
        }
        return allValid;
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            if (currentStep < totalSteps) {
                setCurrentStep(currentStep + 1);
            }
        } else {
            toast.error("Please fill in all required fields");
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            toast.error("Please complete all required fields");
            return;
        }

        try {
            setLoading(true);

            // Calculate total days if not provided
            let totalDays = formData.totalNoOfDays;
            if (!totalDays && formData.startDate && formData.endDate) {
                const start = new Date(formData.startDate);
                const end = new Date(formData.endDate);
                totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
            }

            const submitData = {
                ...formData,
                totalNoOfDays: totalDays,
                activities: typeof formData.activities === 'string'
                    ? formData.activities.split(',').map(a => a.trim()).filter(a => a)
                    : Array.isArray(formData.activities) ? formData.activities : [],
                travelStyle: Array.isArray(formData.travelStyle)
                    ? formData.travelStyle.join(', ')
                    : formData.travelStyle || ""
            };

            await api.post("/trips/generate", submitData);
            toast.success("Trip generated successfully!");
            navigate("/trips");
        } catch (err) {
            console.error("Error generating trip:", err);
            toast.error("Failed to generate trip. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((f) => ({ ...f, [name]: value }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleActivitiesChange = (e) => {
        const value = e.target.value;
        setFormData(f => ({ ...f, activities: value }));

        // Clear error when user starts typing
        if (errors.activities) {
            setErrors(prev => ({ ...prev, activities: '' }));
        }
    };

    const handleTravelStyleChange = (style) => {
        setFormData(f => {
            const currentStyles = f.travelStyle || [];
            const isSelected = currentStyles.includes(style);

            if (isSelected) {
                // Remove style if already selected
                return { ...f, travelStyle: currentStyles.filter(s => s !== style) };
            } else {
                // Add style if not selected
                return { ...f, travelStyle: [...currentStyles, style] };
            }
        });
    };

    // Auto-disable solo option when more than 1 person
    const handlePeopleChange = (e) => {
        const value = parseInt(e.target.value);
        setFormData(f => ({
            ...f,
            noOfPeople: value,
            typeOfTraveller: value === 1 ? f.typeOfTraveller : f.typeOfTraveller === 'Solo' ? '' : f.typeOfTraveller
        }));
    };

    const travellerTypes = ['Solo', 'Couple', 'Family', 'Friends', 'Business'];
    const travelStyles = [
        'Relaxing', 'Adventurous', 'Cultural', 'Romantic', 'Party',
        'Nature', 'Luxury', 'Budget', 'Historical', 'Spiritual',
        'Food & Culinary', 'Photography', 'Shopping', 'Beach', 'Mountain'
    ];
    const budgetRanges = ['₹5,000 - ₹15,000', '₹15,000 - ₹30,000', '₹30,000 - ₹50,000', '₹50,000 - ₹1,00,000', '₹1,00,000+'];
    const accommodationTypes = ['Hotel', 'Resort', 'Hostel', 'Guesthouse', 'Apartment', 'Villa'];
    const foodPreferenceOptions = ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain', 'No Preference'];

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return renderBasicInformation();
            case 2:
                return renderTravelPreferences();
            case 3:
                return renderBudgetAccommodation();
            case 4:
                return renderActivitiesInterests();
            default:
                return null;
        }
    };

    const renderBasicInformation = () => (
        <div className="form-section">
            <Row>
                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-geo-alt me-1"></i>
                            Destination *
                        </Form.Label>
                        <Form.Control
                            type="text"
                            name="destination"
                            placeholder="e.g., Goa, Kerala, Rajasthan"
                            value={formData.destination}
                            onChange={handleChange}
                            isInvalid={!!errors.destination}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.destination}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-people me-1"></i>
                            Number of People *
                        </Form.Label>
                        <Form.Control
                            type="number"
                            name="noOfPeople"
                            min="1"
                            max="20"
                            value={formData.noOfPeople}
                            onChange={handlePeopleChange}
                            isInvalid={!!errors.noOfPeople}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.noOfPeople}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>
            </Row>

            <Row>
                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-calendar me-1"></i>
                            Start Date *
                        </Form.Label>
                        <Form.Control
                            type="date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            isInvalid={!!errors.startDate}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.startDate}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-calendar-check me-1"></i>
                            End Date *
                        </Form.Label>
                        <Form.Control
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                            min={formData.startDate || new Date().toISOString().split('T')[0]}
                            isInvalid={!!errors.endDate}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.endDate}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>
            </Row>

            <Row>
                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-clock me-1"></i>
                            Total Days (Optional)
                        </Form.Label>
                        <Form.Control
                            type="number"
                            name="totalNoOfDays"
                            placeholder="Auto-calculated from dates"
                            value={formData.totalNoOfDays}
                            onChange={handleChange}
                            min="1"
                        />
                        <Form.Text className="text-muted">
                            Leave empty to auto-calculate from dates
                        </Form.Text>
                    </Form.Group>
                </Col>
            </Row>
        </div>
    );

    const renderTravelPreferences = () => (
        <div className="form-section">
            <Row>
                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-person me-1"></i>
                            Type of Traveller *
                        </Form.Label>
                        <Form.Select
                            name="typeOfTraveller"
                            value={formData.typeOfTraveller}
                            onChange={handleChange}
                            isInvalid={!!errors.typeOfTraveller}
                        >
                            <option value="">Select traveller type</option>
                            {travellerTypes.map(type => (
                                <option
                                    key={type}
                                    value={type}
                                    disabled={type === 'Solo' && formData.noOfPeople > 1}
                                >
                                    {type}
                                </option>
                            ))}
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                            {errors.typeOfTraveller}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={12} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-star me-1"></i>
                            Travel Style (Select multiple)
                        </Form.Label>
                        <div className="travel-style-cards mt-2">
                            <Row>
                                {travelStyles.map(style => (
                                    <Col md={3} sm={4} xs={6} key={style} className="mb-2">
                                        <div
                                            className={`travel-style-card ${formData.travelStyle.includes(style) ? 'selected' : ''}`}
                                            onClick={() => handleTravelStyleChange(style)}
                                            style={{
                                                border: '2px solid',
                                                borderColor: formData.travelStyle.includes(style) ? '#0d6efd' : '#dee2e6',
                                                borderRadius: '8px',
                                                padding: '12px 8px',
                                                textAlign: 'center',
                                                cursor: 'pointer',
                                                backgroundColor: formData.travelStyle.includes(style) ? '#e7f3ff' : '#fff',
                                                transition: 'all 0.2s ease',
                                                fontSize: '0.9rem',
                                                fontWeight: formData.travelStyle.includes(style) ? '600' : '500'
                                            }}
                                        >
                                            {formData.travelStyle.includes(style) && (
                                                <i className="bi bi-check-circle-fill text-primary me-1"></i>
                                            )}
                                            {style}
                                        </div>
                                    </Col>
                                ))}
                            </Row>
                        </div>
                    </Form.Group>
                </Col>
            </Row>

            <Row>
                <Col className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-egg-fried me-1"></i>
                            Food Preferences
                        </Form.Label>
                        <Form.Select
                            name="foodPreferences"
                            value={formData.foodPreferences}
                            onChange={handleChange}
                        >
                            <option value="">Select food preference</option>
                            {foodPreferenceOptions.map(pref => (
                                <option key={pref} value={pref}>{pref}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>
            </Row>
        </div>
    );

    const renderBudgetAccommodation = () => (
        <div className="form-section">
            <Row>
                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-currency-rupee me-1"></i>
                            Budget Range *
                        </Form.Label>
                        <Form.Select
                            name="budgetRange"
                            value={formData.budgetRange}
                            onChange={handleChange}
                            isInvalid={!!errors.budgetRange}
                        >
                            <option value="">Select budget range</option>
                            {budgetRanges.map(range => (
                                <option key={range} value={range}>{range}</option>
                            ))}
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                            {errors.budgetRange}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>

                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-house me-1"></i>
                            Accommodation Type
                        </Form.Label>
                        <Form.Select
                            name="accommodationType"
                            value={formData.accommodationType}
                            onChange={handleChange}
                        >
                            <option value="">Select accommodation</option>
                            {accommodationTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>
            </Row>
        </div>
    );

    const renderActivitiesInterests = () => (
        <div className="form-section">
            <Row>
                <Col className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-list-check me-1"></i>
                            Preferred Activities
                        </Form.Label>
                        <Form.Control
                            type="text"
                            name="activities"
                            placeholder="e.g., Sightseeing, Adventure Sports, Beach Activities, Cultural Tours"
                            value={formData.activities}
                            onChange={handleActivitiesChange}
                        />
                        <Form.Text className="text-muted">
                            Separate multiple activities with commas
                        </Form.Text>
                    </Form.Group>
                </Col>
            </Row>

            <Row>
                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-heart-fill me-1"></i>
                            Must Visit Places
                        </Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="mustVisitPlaces"
                            placeholder="e.g., Gateway of India, Marine Drive, Elephanta Caves (separate with commas)"
                            value={formData.mustVisitPlaces}
                            onChange={handleChange}
                        />
                        <Form.Text className="text-muted">
                            Separate multiple places with commas
                        </Form.Text>
                    </Form.Group>
                </Col>

                <Col md={6} className="mb-3">
                    <Form.Group>
                        <Form.Label>
                            <i className="bi bi-x-circle me-1"></i>
                            Places to Avoid
                        </Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="avoid"
                            placeholder="e.g., Crowded markets, Late night activities (separate with commas)"
                            value={formData.avoid}
                            onChange={handleChange}
                        />
                        <Form.Text className="text-muted">
                            Separate multiple items with commas
                        </Form.Text>
                    </Form.Group>
                </Col>
            </Row>
        </div>
    );

    return (
        <>
            <style jsx>{`
                .travel-style-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                    border-color: #0d6efd !important;
                }
                .travel-style-card.selected:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(13,110,253,0.3);
                }
            `}</style>
            <Container className="py-4">
                <Row className="justify-content-center">
                    <Col lg={8}>
                        <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-primary text-white">
                            <div className="d-flex justify-content-between align-items-center">
                                <h4 className="mb-0">
                                    <i className="bi bi-plus-circle me-2"></i>
                                    Plan Your Perfect Trip
                                </h4>
                                <Badge bg="light" text="dark">
                                    Step {currentStep} of {totalSteps}
                                </Badge>
                            </div>
                        </Card.Header>

                        {/* Progress Bar */}
                        <div className="px-4 pt-3">
                            <ProgressBar
                                now={(currentStep / totalSteps) * 100}
                                variant="primary"
                                className="mb-3"
                            />
                            <div className="d-flex justify-content-between mb-3">
                                {Object.entries(stepTitles).map(([step, title]) => (
                                    <div key={step} className="text-center">
                                        <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${
                                            parseInt(step) <= currentStep ? 'bg-primary text-white' : 'bg-light text-muted'
                                        }`} style={{width: '30px', height: '30px', fontSize: '0.8rem'}}>
                                            {parseInt(step) < currentStep ? (
                                                <i className="bi bi-check"></i>
                                            ) : (
                                                step
                                            )}
                                        </div>
                                        <div className="mt-1">
                                            <small className={parseInt(step) <= currentStep ? 'text-primary fw-semibold' : 'text-muted'}>
                                                {title}
                                            </small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Card.Body className="p-4">
                            <Form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <h5 className="text-primary mb-3">
                                        <i className="bi bi-info-circle me-2"></i>
                                        {stepTitles[currentStep]}
                                    </h5>
                                    {renderStepContent()}
                            </div>

                            {/* Navigation Buttons */}
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    {currentStep > 1 && (
                                        <Button
                                            variant="outline-secondary"
                                            onClick={handlePrevious}
                                            disabled={loading}
                                            type="button"
                                        >
                                            <i className="bi bi-arrow-left me-2"></i>
                                            Previous
                                        </Button>
                                    )}
                                    {currentStep === 1 && (
                                        <Button
                                            variant="outline-secondary"
                                            onClick={() => navigate(-1)}
                                            disabled={loading}
                                            type="button"
                                        >
                                            <i className="bi bi-x me-2"></i>
                                            Cancel
                                        </Button>
                                    )}
                                </div>

                                <div>
                                    {currentStep < totalSteps ? (
                                        <Button
                                            variant="primary"
                                            onClick={handleNext}
                                            disabled={loading}
                                            type="button"
                                        >
                                            Next
                                            <i className="bi bi-arrow-right ms-2"></i>
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={handleSubmit}
                                            variant="success"
                                            size="lg"
                                            disabled={loading}
                                            type="button"
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                    Generating Trip...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-magic me-2"></i>
                                                    Generate My Trip
                                                </>
                                            )}
                                        </Button>
                                    )}
                                </div>
                            </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
        </>
    );
}

export default TripForm;
