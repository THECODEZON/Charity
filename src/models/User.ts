import mongoose, { Document, Model, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: "USER" | "ADMIN";
  isSubscribed: boolean;
  winnings: number;
  selectedCharityId?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, select: false },
    role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
    isSubscribed: { type: Boolean, default: false },
    winnings: { type: Number, default: 0 },
    selectedCharityId: { type: Schema.Types.ObjectId, ref: "Charity", default: null },
  },
  { timestamps: true }
);

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
