const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
    {
        itemName: {
            type: String,
            required: [true, "Item name is required"],
            trim: true,
            minlength: [2, "Item name must be at least 2 characters"],
            maxlength: [100, "Item name must be at most 100 characters"]
        },

        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            minlength: [5, "Description must be at least 5 characters"],
            maxlength: [1000, "Description must be at most 1000 characters"]
        },

        category: {
            type: String,
            required: true,
            enum: ["Electronics", "Documents", "Accessories", "Clothing", "Other"]
        },

        type: {
            type: String,
            required: true,
            enum: ["Lost", "Found"]
        },

        location: {
            type: String,
            required: [true, "Location is required"],
            trim: true,
            minlength: [2, "Location must be at least 2 characters"],
            maxlength: [200, "Location must be at most 200 characters"]
        },

        date: {
            type: Date,
            required: [true, "Date is required"]
        },

        contactName: {
            type: String,
            required: [true, "Contact name is required"],
            trim: true,
            minlength: [2, "Contact name must be at least 2 characters"],
            maxlength: [100, "Contact name must be at most 100 characters"]
        },

        contactEmail: {
            type: String,
            required: [true, "Contact email is required"],
            trim: true,
            lowercase: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Contact email must be a valid email address"]
        },

        status: {
            type: String,
            enum: ["Open", "Resolved"],
            default: "Open"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Item", itemSchema);