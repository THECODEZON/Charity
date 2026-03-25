import mongoose, { Document, Model, Schema } from "mongoose";

export interface IDraw extends Document {
  drawNumber: number;
  winningNumbers: number[];
  status: "PENDING" | "COMPLETED";
  createdAt: Date;
}

const DrawSchema = new Schema<IDraw>(
  {
    drawNumber: { type: Number, required: true, unique: true },
    winningNumbers: { type: [Number], required: true },
    status: { type: String, enum: ["PENDING", "COMPLETED"], default: "COMPLETED" },
  },
  { timestamps: true }
);

export const Draw: Model<IDraw> = mongoose.models.Draw || mongoose.model<IDraw>("Draw", DrawSchema);
