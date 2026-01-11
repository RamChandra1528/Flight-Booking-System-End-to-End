import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
  pnr: string;
  user_id: mongoose.Types.ObjectId;
  flight_id: string;
  passenger_name: string;
  final_price: number;
  booking_date: Date;
  flight_details: {
    airline: string;
    departure_city: string;
    arrival_city: string;
    departure_time: Date;
    arrival_time: Date;
    duration: string;
  };
}

const bookingSchema = new Schema<IBooking>({
  pnr: {
    type: String,
    required: true,
    unique: true,
  },
  user_id: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  flight_id: {
    type: String,
    required: true,
  },
  passenger_name: {
    type: String,
    required: true,
  },
  final_price: {
    type: Number,
    required: true,
  },
  booking_date: {
    type: Date,
    default: Date.now,
  },
  flight_details: {
    airline: String,
    departure_city: String,
    arrival_city: String,
    departure_time: Date,
    arrival_time: Date,
    duration: String,
  },
}, {
  timestamps: true,
});

export default mongoose.model<IBooking>('Booking', bookingSchema);
