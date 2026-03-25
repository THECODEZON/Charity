import mongoose, { Document, Model, Schema } from "mongoose";

export interface ICharity extends Document {
  name: string;
  description: string;
}

const CharitySchema = new Schema<ICharity>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const Charity: Model<ICharity> = mongoose.models.Charity || mongoose.model<ICharity>("Charity", CharitySchema);
