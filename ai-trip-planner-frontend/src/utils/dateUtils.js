// Date utility functions for Wanderly

export const formatDate = (dateString, options = {}) => {
    if (!dateString) return 'Not specified';
    
    const defaultOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        ...options
    };
    
    return new Date(dateString).toLocaleDateString('en-IN', defaultOptions);
};

export const formatDateLong = (dateString) => {
    return formatDate(dateString, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

export const formatDateShort = (dateString) => {
    return formatDate(dateString, {
        month: 'short',
        day: 'numeric'
    });
};

export const calculateDaysBetween = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays + 1; // Include both start and end dates
};

export const getTripStatus = (startDate, endDate) => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (now < start) {
        return { status: 'upcoming', variant: 'warning', text: 'Upcoming' };
    }
    if (now > end) {
        return { status: 'completed', variant: 'secondary', text: 'Completed' };
    }
    return { status: 'active', variant: 'success', text: 'Active' };
};

export const isDateInPast = (dateString) => {
    if (!dateString) return false;
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
};

export const getTodayDateString = () => {
    return new Date().toISOString().split('T')[0];
};

export const addDaysToDate = (dateString, days) => {
    const date = new Date(dateString);
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
};

export const formatCreatedDate = (dateInput) => {
    if (!dateInput) {
        console.log('No date input provided');
        return 'Not available';
    }

    try {
        let date;

        console.log('Formatting date input:', dateInput, 'Type:', typeof dateInput);

        // Handle different input types
        if (dateInput instanceof Date) {
            date = dateInput;
        } else if (typeof dateInput === 'string') {
            // Remove any extra whitespace
            const cleanInput = dateInput.trim();

            // Try parsing as ISO string first
            date = new Date(cleanInput);

            // If invalid, try parsing as timestamp string
            if (isNaN(date.getTime())) {
                const timestamp = parseInt(cleanInput);
                if (!isNaN(timestamp)) {
                    // Handle both milliseconds and seconds timestamps
                    date = new Date(timestamp > 1000000000000 ? timestamp : timestamp * 1000);
                }
            }

            // If still invalid, try other common formats
            if (isNaN(date.getTime())) {
                // Try parsing with different separators
                const formats = [
                    cleanInput.replace(/[-]/g, '/'),
                    cleanInput.replace(/[.]/g, '/'),
                    cleanInput.replace(/[\\]/g, '/')
                ];

                for (const format of formats) {
                    date = new Date(format);
                    if (!isNaN(date.getTime())) {
                        break;
                    }
                }
            }
        } else if (typeof dateInput === 'number') {
            // Handle both milliseconds and seconds timestamps
            date = new Date(dateInput > 1000000000000 ? dateInput : dateInput * 1000);
        } else {
            console.log('Unsupported date input type:', typeof dateInput);
            return 'Not available';
        }

        // Final validation
        if (!date || isNaN(date.getTime())) {
            console.log('Failed to parse date:', dateInput);
            return 'Not available';
        }

        console.log('Successfully parsed date:', date);

        const day = date.getDate();
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();

        // Format time manually to ensure consistency
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        const time = `${hours}:${minutes}:${seconds}`;

        const result = `${day} ${month} ${year} at ${time} UTC+5:30`;
        console.log('Formatted date result:', result);

        return result;
    } catch (error) {
        console.error('Error formatting created date:', error, 'Input:', dateInput);
        return 'Not available';
    }
};

export const formatBudget = (budget) => {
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
