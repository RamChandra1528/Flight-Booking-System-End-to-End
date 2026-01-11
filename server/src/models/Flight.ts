import mongoose, { Document, Schema } from 'mongoose';

export interface IFlight extends Document {
  flight_id: string;
  airline: string;
  departure_city: string;
  arrival_city: string;
  base_price: number;
  departure_time: Date;
  arrival_time: Date;
  duration: string;
}

const flightSchema = new Schema<IFlight>({
  flight_id: {
    type: String,
    required: true,
    unique: true,
  },
  airline: {
    type: String,
    required: true,
  },
  departure_city: {
    type: String,
    required: true,
  },
  arrival_city: {
    type: String,
    required: true,
  },
  base_price: {
    type: Number,
    required: true,
    min: 2000,
    max: 3000,
  },
  departure_time: {
    type: Date,
    required: true,
  },
  arrival_time: {
    type: Date,
    required: true,
  },
  duration: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model<IFlight>('Flight', flightSchema);
