const express = require("express");
const router = express.Router();

const Item = require("../models/Item");

const ITEM_FIELDS = [
    "itemName",
    "description",
    "category",
    "type",
    "location",
    "date",
    "contactName",
    "contactEmail",
    "status"
];

const getAllowedFields = (body) => {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return null;
    }

    const unexpectedFields = Object.keys(body).filter(
        (field) => !ITEM_FIELDS.includes(field)
    );

    if (unexpectedFields.length > 0) {
        return { error: `Unexpected field${unexpectedFields.length > 1 ? "s" : ""}: ${unexpectedFields.join(", ")}` };
    }

    return Object.fromEntries(
        Object.entries(body).filter(([field]) => ITEM_FIELDS.includes(field))
    );
};

const getValidationMessage = (error) => {
    if (error.name === "ValidationError" && error.errors) {
        return Object.values(error.errors)
            .map((fieldError) => fieldError.message)
            .join(". ");
    }

    if (error.name === "CastError") {
        return "Invalid item ID";
    }

    return "Invalid item data";
};

// GET all items
router.get("/", async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });
        res.status(200).json(items);
    } catch {
        res.status(500).json({ message: "Unable to retrieve items" });
    }
});

// GET item by ID
router.get("/:id", async (req, res) => {
    try {
        if (!Item.base.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid item ID" });
        }

        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.status(200).json(item);
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid item ID" });
        }

        res.status(500).json({ message: "Unable to retrieve item" });
    }
});

// CREATE item
router.post("/", async (req, res) => {
    try {
        const allowedFields = getAllowedFields(req.body);

        if (!allowedFields) {
            return res.status(400).json({ message: "Request body must be a JSON object" });
        }

        if (allowedFields.error) {
            return res.status(400).json({ message: allowedFields.error });
        }

        const newItem = await Item.create(allowedFields);
        res.status(201).json(newItem);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: getValidationMessage(error) });
        }

        res.status(500).json({ message: "Unable to create item" });
    }
});

// UPDATE item
router.put("/:id", async (req, res) => {
    try {
        if (!Item.base.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid item ID" });
        }

        const allowedFields = getAllowedFields(req.body);

        if (!allowedFields) {
            return res.status(400).json({ message: "Request body must be a JSON object" });
        }

        if (allowedFields.error) {
            return res.status(400).json({ message: allowedFields.error });
        }

        if (Object.keys(allowedFields).length === 0) {
            return res.status(400).json({ message: "Request body must include at least one Item field" });
        }

        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            allowedFields,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedItem) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.status(200).json(updatedItem);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: getValidationMessage(error) });
        }

        res.status(500).json({ message: "Unable to update item" });
    }
});

// DELETE item
router.delete("/:id", async (req, res) => {
    try {
        if (!Item.base.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid item ID" });
        }

        const deletedItem = await Item.findByIdAndDelete(req.params.id);

        if (!deletedItem) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.status(200).json({ message: "Item deleted successfully" });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid item ID" });
        }

        res.status(500).json({ message: "Unable to delete item" });
    }
});

module.exports = router;