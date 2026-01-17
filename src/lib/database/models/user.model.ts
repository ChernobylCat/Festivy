import { type Document, type Model, model, models, Schema } from "mongoose";

interface IUser extends Document {
  _id: string;
  clerkId: string;
  email: string;
  username: string;
  firstName: string | null;
  lastName: string | null;
  photo: string;
}

const UserSchema = new Schema({
  clerkId: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  firstName: { type: String, required: false },
  lastName: { type: String, required: false },
  photo: { type: String, required: true },
});

const UserModel =
  (models.User as Model<IUser>) ?? model<IUser>("User", UserSchema);

export default UserModel;
