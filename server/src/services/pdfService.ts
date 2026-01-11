import PDFDocument from 'pdfkit';
import { IBooking } from '../models/Booking';

export const generateTicketPDF = (booking: IBooking): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const buffers: Buffer[] = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfData = Buffer.concat(buffers);
        resolve(pdfData);
      });

      // Header
      doc.fontSize(24)
        .fillColor('#1e40af')
        .text('FLIGHT TICKET', { align: 'center' })
        .moveDown();

      // PNR
      doc.fontSize(12)
        .fillColor('#000')
        .text(`PNR: ${booking.pnr}`, { align: 'center' })
        .moveDown(2);

      // Passenger Details Section
      doc.fontSize(16)
        .fillColor('#1e40af')
        .text('Passenger Details')
        .moveDown(0.5);

      doc.fontSize(12)
        .fillColor('#000')
        .text(`Name: ${booking.passenger_name}`)
        .moveDown(1.5);

      // Flight Details Section
      doc.fontSize(16)
        .fillColor('#1e40af')
        .text('Flight Details')
        .moveDown(0.5);

      doc.fontSize(12)
        .fillColor('#000')
        .text(`Airline: ${booking.flight_details.airline}`)
        .text(`Flight ID: ${booking.flight_id}`)
        .moveDown(0.5);

      // Route
      doc.fontSize(14)
        .fillColor('#1e40af')
        .text('Route', { continued: false })
        .moveDown(0.3);

      doc.fontSize(12)
        .fillColor('#000')
        .text(`${booking.flight_details.departure_city} → ${booking.flight_details.arrival_city}`)
        .moveDown(0.5);

      // Time Details
      doc.text(`Departure: ${new Date(booking.flight_details.departure_time).toLocaleString('en-IN')}`)
        .text(`Arrival: ${new Date(booking.flight_details.arrival_time).toLocaleString('en-IN')}`)
        .text(`Duration: ${booking.flight_details.duration}`)
        .moveDown(1.5);

      // Payment Details Section
      doc.fontSize(16)
        .fillColor('#1e40af')
        .text('Payment Details')
        .moveDown(0.5);

      doc.fontSize(14)
        .fillColor('#000')
        .text(`Amount Paid: ₹${booking.final_price.toLocaleString('en-IN')}`)
        .moveDown(0.5);

      doc.fontSize(12)
        .text(`Booking Date: ${new Date(booking.booking_date).toLocaleString('en-IN')}`)
        .moveDown(2);

      // Footer
      doc.fontSize(10)
        .fillColor('#666')
        .text('Thank you for booking with us!', { align: 'center' })
        .text('Please arrive at the airport 2 hours before departure.', { align: 'center' });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};
