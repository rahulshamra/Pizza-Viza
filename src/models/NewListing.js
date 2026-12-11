import mongoose from "mongoose";

const ListingSchema = new mongoose.Schema(
  {
    restaurantName: { type: String, required: true },
    sellerName:     { type: String },
    name:           { type: String, required: true },
    category:       { type: String, required: true },
    foodType:       { type: String, required: true },
    description:    { type: String, required: true },
    price: {
      small:  { type: Number },
      medium: { type: Number },
      large:  { type: Number },
    },
    // array of cloudinary URLs
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length > 0,
        message: "At least one image is required.",
      },
    },
    rating: [
      {
        username: { type: String, required: true },
        stars:    { type: Number, required: true, min: 1, max: 5 },
        review:   { type: String },
      },
    ],
  },
  { timestamps: true }
);

const NewListing = mongoose.models.NewListing || mongoose.model("NewListing", ListingSchema);
export default NewListing;