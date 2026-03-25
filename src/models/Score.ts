import mongoose, { Document, Model, Schema } from "mongoose";

export interface IScore extends Document {
  userId: mongoose.Types.ObjectId;
  value: number;
  date: Date;
}

const ScoreSchema = new Schema<IScore>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    value: { type: Number, required: true, min: 1, max: 45 },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Optional: Index on userId and date to quickly retrieve the latest 5 scores
ScoreSchema.index({ userId: 1, date: -1 });

export const Score: Model<IScore> = mongoose.models.Score || mongoose.model<IScore>("Score", ScoreSchema);
