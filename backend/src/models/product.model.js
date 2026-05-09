const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    symbol:{
        type: String,
        unique: true,
        required: true
    },

    name:{
        type: String,
        required: true
    },

    total_quantity:{
        type:Number,
        default: 0
    }
}, {timestamps: true});

const Product = mongoose.model('Product', productSchema);

const ownershipSchema = new mongoose.Schema({
    ownedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    productOwned:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    },

    amountOwned:{
        type:Number,
        required: true,
        min: 0
    }
}, {timestamps: true});

const Ownership = mongoose.model('Ownership', ownershipSchema);

module.exports = {
    Product,
    Ownership
}