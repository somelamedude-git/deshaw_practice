const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },

    side: {
        type: String,
        enum: ['BUY', 'SELL'],
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    price: {
        type: Number,
        required: true
    },

    filledQuantity: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        enum: ['OPEN', 'PARTIAL', 'FILLED', 'CANCELLED'],
        default: 'OPEN'
    }

}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);