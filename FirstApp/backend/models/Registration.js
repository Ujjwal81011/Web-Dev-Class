import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [60, "Name cannot exceed 60 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, "Please enter a valid email"]
    },
    // Demo/basic project only. For a real login system, hash passwords with bcrypt.
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"]
    },
    age: {
      type: Number,
      min: [18, "Age must be at least 18"],
      max: [100, "Age cannot exceed 100"]
    },
    dob: { type: Date },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other", ""],
      default: ""
    },
    course: {
      type: String,
      enum: ["React", "Java", "Python", "Flutter", "Node", ""],
      default: ""
    },
    skills: {
      type: [String],
      default: [],
      validate: {
        validator: values => values.every(skill =>
          ["Java", "React", "Python", "Flutter"].includes(skill)
        ),
        message: "One or more skills are invalid"
      }
    },
    country: {
      type: String,
      enum: ["India", "USA", "UK", "Canada", ""],
      default: ""
    },
    address: { type: String, trim: true, maxlength: [500, "Address is too long"] },
    website: {
      type: String,
      trim: true,
      validate: {
        validator: value => !value || /^https?:\/\/.+\..+/.test(value),
        message: "Website must be a valid HTTP or HTTPS URL"
      }
    },
    time: { type: String, match: [/^$|^([01]\\d|2[0-3]):[0-5]\\d$/, "Enter time in HH:mm format"] },
    color: { type: String, match: [/^#([0-9a-fA-F]{6})$/, "Color must be a hex color"] },
    experience: { type: Number, min: 0, max: 20, default: 0 },
    terms: {
      type: Boolean,
      required: true,
      validate: { validator: value => value === true, message: "Terms must be accepted" }
    },
    photo: { type: String, default: "" }
  },
  { timestamps: true }
);

const Registration = mongoose.model("Registration", registrationSchema);
export default Registration;
