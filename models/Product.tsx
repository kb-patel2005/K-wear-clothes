import mongoose, { Schema, model, models } from "mongoose";

const ProductAttributeValueSchema = new Schema(
  {
    name: { type: String, required: true },
    value: { type: String },
    imageIndex: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const ProductAttributeSchema = new Schema(
  {
    title: { type: String, required: true },
    values: {
      type: [ProductAttributeValueSchema],
      default: [],
    },
  },
  { _id: false }
);

const ProductHighlightSchema = new Schema(
  {
    title: { type: String, required: true },
    value: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false }
);

const ProductFeatureSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false }
);

const ProductMoreAboutSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    features: {
      type: [ProductFeatureSchema],
      default: [],
    },
  },
  { _id: false }
);

const ProductSchema = new Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    title: { type: String, required: true },
    shortDescription: { type: String, required: true },
    originalPrice: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, required: true, min: 0 },
    rating: { type: Number, required: true, min: 0, max: 5 },
    category: { type: String, required: true},
    images: { type: [String], default: [] },
    attributes: { type: [ProductAttributeSchema], default: [] },
    highlights: { type: [ProductHighlightSchema], default: [] },
    moreAbout: {
      type: ProductMoreAboutSchema,
      default: undefined,
    },
  },
  { timestamps: true }
);

const Product =
  models.Product || model("Product", ProductSchema);

export default Product;