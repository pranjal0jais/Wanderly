import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

class PDFService {
    constructor() {
        this.doc = null;
        this.pageHeight = 297; // A4 height in mm
        this.pageWidth = 210; // A4 width in mm
        this.margin = 20;
        this.currentY = this.margin;
        this.lineHeight = 7;
    }

    // Initialize PDF document
    initializePDF() {
        this.doc = new jsPDF('p', 'mm', 'a4');
        this.currentY = this.margin;
        return this.doc;
    }

    // Add new page if needed
    checkPageBreak(requiredHeight = 20) {
        if (this.currentY + requiredHeight > this.pageHeight - this.margin) {
            this.doc.addPage();
            this.currentY = this.margin;
            return true;
        }
        return false;
    }

    // Add title
    addTitle(text) {
        this.doc.setFontSize(24);
        this.doc.setFont('helvetica', 'bold');
        this.doc.text(text, this.margin, this.currentY);
        this.currentY += 15;
    }

    // Add section header
    addSectionHeader(text) {
        this.checkPageBreak(20);
        this.doc.setFontSize(16);
        this.doc.setFont('helvetica', 'bold');
        this.doc.setTextColor(13, 110, 253); // Bootstrap primary blue
        this.doc.text(text.toUpperCase(), this.margin, this.currentY);
        this.currentY += 8;

        // Add underline
        this.doc.setDrawColor(13, 110, 253);
        this.doc.setLineWidth(0.5);
        this.doc.line(this.margin, this.currentY, this.pageWidth - this.margin, this.currentY);
        this.currentY += 8;
    }

    // Add regular text
    addText(label, value, isMultiline = false) {
        this.checkPageBreak(12);
        this.doc.setFontSize(11);
        this.doc.setFont('helvetica', 'bold');
        this.doc.setTextColor(0, 0, 0);
        this.doc.text(label + ':', this.margin, this.currentY);

        this.doc.setFont('helvetica', 'normal');
        this.doc.setTextColor(64, 64, 64); // Slightly lighter for values

        if (isMultiline && value) {
            const lines = this.doc.splitTextToSize(value, this.pageWidth - this.margin - 55);
            this.doc.text(lines, this.margin + 50, this.currentY);
            this.currentY += lines.length * this.lineHeight + 2;
        } else {
            const displayValue = value || 'Not specified';
            // Handle long single-line values
            const valueLines = this.doc.splitTextToSize(displayValue, this.pageWidth - this.margin - 55);
            this.doc.text(valueLines, this.margin + 50, this.currentY);
            this.currentY += valueLines.length * this.lineHeight + 2;
        }

        this.doc.setTextColor(0, 0, 0); // Reset color
    }

    // Add day header
    addDayHeader(dayNumber, dayTitle, date) {
        this.checkPageBreak(20);
        this.doc.setFontSize(14);
        this.doc.setFont('helvetica', 'bold');
        this.doc.setTextColor(40, 167, 69); // Bootstrap success green

        const headerText = `DAY ${dayNumber}: ${dayTitle.toUpperCase()}`;
        this.doc.text(headerText, this.margin, this.currentY);
        this.currentY += 8;

        if (date) {
            this.doc.setFontSize(11);
            this.doc.setFont('helvetica', 'normal');
            this.doc.setTextColor(108, 117, 125); // Bootstrap muted
            this.doc.text(`Date: ${new Date(date).toLocaleDateString('en-IN')}`, this.margin, this.currentY);
            this.currentY += 6;
        }

        // Add separator line
        this.doc.setDrawColor(40, 167, 69);
        this.doc.setLineWidth(0.3);
        this.doc.line(this.margin, this.currentY, this.pageWidth - this.margin, this.currentY);
        this.currentY += 8;
    }

    // Add activity
    addActivity(activity, index) {
        this.checkPageBreak(25);

        // Activity title with number
        this.doc.setFontSize(12);
        this.doc.setFont('helvetica', 'bold');
        this.doc.setTextColor(0, 0, 0);
        this.doc.text(`${index + 1}. ${activity.title}`, this.margin + 5, this.currentY);
        this.currentY += 8;

        // Activity details
        this.doc.setFontSize(10);
        this.doc.setFont('helvetica', 'normal');
        this.doc.setTextColor(108, 117, 125);

        if (activity.time) {
            this.doc.setFont('helvetica', 'bold');
            this.doc.text('Time:', this.margin + 10, this.currentY);
            this.doc.setFont('helvetica', 'normal');
            this.doc.text(activity.time, this.margin + 30, this.currentY);
            this.currentY += 6;
        }

        if (activity.location) {
            this.doc.setFont('helvetica', 'bold');
            this.doc.text('Location:', this.margin + 10, this.currentY);
            this.doc.setFont('helvetica', 'normal');
            const locationLines = this.doc.splitTextToSize(activity.location, this.pageWidth - this.margin - 40);
            this.doc.text(locationLines, this.margin + 40, this.currentY);
            this.currentY += locationLines.length * 6;
        }

        if (activity.description) {
            this.doc.setFont('helvetica', 'bold');
            this.doc.text('Description:', this.margin + 10, this.currentY);
            this.currentY += 6;
            this.doc.setFont('helvetica', 'normal');
            const descLines = this.doc.splitTextToSize(activity.description, this.pageWidth - this.margin - 15);
            this.doc.text(descLines, this.margin + 10, this.currentY);
            this.currentY += descLines.length * 6;
        }

        // Cost and Duration on same line
        if (activity.cost || activity.duration) {
            this.doc.setFont('helvetica', 'bold');
            let details = '';
            if (activity.cost) {
                details += `Cost: Rs.${activity.cost}`;
            }
            if (activity.duration) {
                details += (details ? ' | ' : '') + `Duration: ${activity.duration} hours`;
            }
            this.doc.text(details, this.margin + 10, this.currentY);
            this.currentY += 6;
        }

        if (activity.travelInfo) {
            this.doc.setTextColor(184, 92, 0); // Orange color for travel info
            this.doc.setFont('helvetica', 'bold');
            this.doc.text('Travel Info:', this.margin + 10, this.currentY);
            this.doc.setFont('helvetica', 'normal');
            const travelLines = this.doc.splitTextToSize(activity.travelInfo, this.pageWidth - this.margin - 40);
            this.doc.text(travelLines, this.margin + 40, this.currentY);
            this.currentY += travelLines.length * 6;
            this.doc.setTextColor(108, 117, 125); // Reset color
        }

        this.currentY += 5; // Space between activities
    }

    // Format budget
    formatBudget(budget) {
        if (!budget) return 'Not specified';
        if (typeof budget === 'number') {
            return `Rs. ${budget.toLocaleString('en-IN')}`;
        }
        return budget;
    }

    // Format date
    formatDate(dateString) {
        if (!dateString) return 'Not specified';
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Generate complete trip PDF
    async generateTripPDF(trip) {
        try {
            this.initializePDF();

            // Title
            this.addTitle(`Trip to ${trip.destination}`);
            this.currentY += 5;

            // Trip dates
            this.doc.setFontSize(12);
            this.doc.setFont('helvetica', 'normal');
            this.doc.setTextColor(108, 117, 125);
            this.doc.text(`${this.formatDate(trip.startDate)} - ${this.formatDate(trip.endDate)}`, this.margin, this.currentY);
            this.currentY += 15;

            // Trip Overview Section
            this.addSectionHeader('Trip Overview');
            this.addText('Destination', trip.destination);
            this.addText('Travel Style', trip.travelStyle);
            this.addText('Traveller Type', trip.typeOfTraveller);
            this.addText('Number of People', `${trip.noOfPeople} ${trip.noOfPeople === 1 ? 'Person' : 'People'}`);
            this.addText('Duration', `${trip.totalNoOfDays || 'N/A'} Days`);
            this.addText('Budget Range', trip.budgetRange);
            this.addText('Estimated Budget', this.formatBudget(trip.estimatedBudget));
            this.addText('Food Preferences', trip.foodPreferences);
            this.addText('Accommodation Type', trip.accommodationType);

            this.currentY += 3; // Extra spacing after basic info

            if (trip.activities && trip.activities.length > 0) {
                this.addText('Preferred Activities', trip.activities.join(', '), true);
            }

            if (trip.mustVisitPlaces) {
                this.addText('Must Visit Places', trip.mustVisitPlaces, true);
            }

            if (trip.avoid) {
                this.addText('Places to Avoid', trip.avoid, true);
            }

            // Daily Itinerary Section
            if (trip.days && trip.days.length > 0) {
                this.currentY += 10;
                this.addSectionHeader('Daily Itinerary');

                trip.days.forEach((day, index) => {
                    this.addDayHeader(index + 1, day.day, day.date);

                    if (day.accommodation) {
                        this.checkPageBreak(12);
                        this.doc.setFontSize(12);
                        this.doc.setFont('helvetica', 'bold');
                        this.doc.setTextColor(13, 110, 253);
                        this.doc.text('ACCOMMODATION:', this.margin + 5, this.currentY);
                        this.currentY += 7;
                        this.doc.setFont('helvetica', 'normal');
                        this.doc.setTextColor(0, 0, 0);
                        const accLines = this.doc.splitTextToSize(day.accommodation, this.pageWidth - this.margin - 10);
                        this.doc.text(accLines, this.margin + 5, this.currentY);
                        this.currentY += (accLines.length * 6) + 5;
                    }

                    if (day.note) {
                        this.checkPageBreak(12);
                        this.doc.setFontSize(12);
                        this.doc.setFont('helvetica', 'bold');
                        this.doc.setTextColor(23, 162, 184);
                        this.doc.text('DAY NOTE:', this.margin + 5, this.currentY);
                        this.currentY += 7;
                        this.doc.setFont('helvetica', 'normal');
                        this.doc.setTextColor(0, 0, 0);
                        const noteLines = this.doc.splitTextToSize(day.note, this.pageWidth - this.margin - 10);
                        this.doc.text(noteLines, this.margin + 5, this.currentY);
                        this.currentY += (noteLines.length * 6) + 5;
                    }

                    if (day.activities && day.activities.length > 0) {
                        this.checkPageBreak(12);
                        this.doc.setFontSize(12);
                        this.doc.setFont('helvetica', 'bold');
                        this.doc.setTextColor(40, 167, 69);
                        this.doc.text('ACTIVITIES:', this.margin + 5, this.currentY);
                        this.currentY += 10;

                        day.activities.forEach((activity, actIndex) => {
                            this.addActivity(activity, actIndex);
                        });
                    }

                    this.currentY += 5; // Space between days
                });
            }

            // Footer
            const totalPages = this.doc.internal.getNumberOfPages();
            for (let i = 1; i <= totalPages; i++) {
                this.doc.setPage(i);
                this.doc.setFontSize(8);
                this.doc.setTextColor(108, 117, 125);

                // Center footer
                this.doc.text(
                    `Generated by Wanderly - Page ${i} of ${totalPages}`,
                    this.pageWidth / 2,
                    this.pageHeight - 10,
                    { align: 'center' }
                );

                // Right footer with date
                const currentDate = new Date().toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                });
                this.doc.text(
                    `Generated: ${currentDate}`,
                    this.pageWidth - this.margin,
                    this.pageHeight - 10,
                    { align: 'right' }
                );
            }

            return this.doc;

        } catch (error) {
            console.error('Error generating PDF:', error);
            throw new Error('Failed to generate PDF');
        }
    }

    // Save PDF with trip name
    async saveTripPDF(trip) {
        try {
            // Validate trip data
            if (!trip || !trip.destination) {
                throw new Error('Invalid trip data: destination is required');
            }

            const pdf = await this.generateTripPDF(trip);

            // Create a clean filename
            const cleanDestination = trip.destination
                .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special characters
                .replace(/\s+/g, '_') // Replace spaces with underscores
                .substring(0, 50); // Limit length

            const currentDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
            const fileName = `${cleanDestination}_Trip_Plan_${currentDate}.pdf`;

            pdf.save(fileName);
            return fileName;
        } catch (error) {
            console.error('Error saving PDF:', error);
            throw new Error(`Failed to generate PDF: ${error.message}`);
        }
    }

    // Preview PDF in new tab
    async previewTripPDF(trip) {
        try {
            const pdf = await this.generateTripPDF(trip);
            const pdfBlob = pdf.output('blob');
            const pdfUrl = URL.createObjectURL(pdfBlob);
            window.open(pdfUrl, '_blank');
            return pdfUrl;
        } catch (error) {
            console.error('Error previewing PDF:', error);
            throw new Error(`Failed to preview PDF: ${error.message}`);
        }
    }

    // Get PDF as blob for further processing
    async getTripPDFBlob(trip) {
        try {
            const pdf = await this.generateTripPDF(trip);
            return pdf.output('blob');
        } catch (error) {
            console.error('Error generating PDF blob:', error);
            throw new Error(`Failed to generate PDF blob: ${error.message}`);
        }
    }
}

export default new PDFService();
