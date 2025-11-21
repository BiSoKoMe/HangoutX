import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  avatarUrl?: string;
  role: 'user' | 'business' | 'admin';
  favorites: string[];
  preferences: string[];
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatarUrl: String,
    role: { type: String, enum: ['user', 'business', 'admin'], default: 'user' },
    favorites: [{ type: Schema.Types.ObjectId, ref: 'Place' }],
    preferences: [{ type: String }],
  },
  { timestamps: true }
);

export const User = model<IUser>('User', userSchema);
