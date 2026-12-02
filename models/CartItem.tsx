import { Schema } from "mongoose";

const cartItemSchema = new Schema(
    {
        productId: {
            type: Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            default: 1,
            min: 1,
        },
        variant: {
            type: Map,
            of: String,
            default: {},
        },
    },
    { _id: false }
);

export default cartItemSchema;