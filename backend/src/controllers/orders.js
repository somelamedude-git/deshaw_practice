const Order = require('../models/order.model');
const { Ownership } = require('../models/product.model');

const sellProduct = async (req, res) => {

    const user_id = req.user_id;

    let {
        product_id,
        quantity_selling,
        price
    } = req.body;

    try {

        if (
            !user_id ||
            !product_id ||
            !quantity_selling ||
            !price
        ) {
            return res.status(400).json({
                success: false,
                message: "Incomplete information"
            });
        }

        quantity_selling = Number(quantity_selling);
        price = Number(price);

        const own = await Ownership.findOne({
            ownedBy: user_id,
            productOwned: product_id
        });

        if (!own) {
            return res.status(401).json({
                success: false,
                message: "You do not own this product"
            });
        }

        if (own.amountOwned < quantity_selling) {
            return res.status(400).json({
                success: false,
                message: "Not enough shares"
            });
        }


        own.amountOwned -= quantity_selling;
        await own.save();

        const int_buying = await Order.find({
            side: 'BUY',
            product: product_id,
            price: { $gte: price },
            status: { $ne: 'FILLED' }
        }).sort({
            price: -1,
            createdAt: 1
        });

        let remainingQuantity = quantity_selling;

        const orders_to_delete = [];

        for (let i = 0; i < int_buying.length; i++) {

            if (remainingQuantity <= 0) break;

            const currOrder = int_buying[i];

            const availableQuantity =
                currOrder.quantity -
                currOrder.filledQuantity;

            if (availableQuantity <= 0) continue;

            const tradedQuantity = Math.min(
                remainingQuantity,
                availableQuantity
            );

            currOrder.filledQuantity += tradedQuantity;

            if (
                currOrder.filledQuantity ===
                currOrder.quantity
            ) {

                currOrder.status = 'FILLED';

                orders_to_delete.push(currOrder._id);

            } else {

                currOrder.status = 'PARTIAL';

                await currOrder.save();
            }


            let buyerOwnership = await Ownership.findOne({
                ownedBy: currOrder.user,
                productOwned: product_id
            });

            if (!buyerOwnership) {

                buyerOwnership = await Ownership.create({
                    ownedBy: currOrder.user,
                    productOwned: product_id,
                    amountOwned: tradedQuantity
                });

            } else {

                buyerOwnership.amountOwned += tradedQuantity;
                await buyerOwnership.save();
            }

            remainingQuantity -= tradedQuantity;
        }


        if (orders_to_delete.length > 0) {

            await Order.deleteMany({
                _id: { $in: orders_to_delete }
            });
        }

        

        if (remainingQuantity > 0) {

            await Order.create({
                user: user_id,
                product: product_id,
                side: 'SELL',
                quantity: remainingQuantity,
                price: price,
                filledQuantity: 0,
                status: 'OPEN'
            });
        }

        return res.status(200).json({
            success: true,
            message: "Sell order processed successfully"
        });

    }
    catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};




const buyProduct = async (req, res) => {

    const user_id = req.user_id;

    let {
        product_id,
        quantity_buying,
        price
    } = req.body;

    try {

        if (
            !user_id ||
            !product_id ||
            !quantity_buying ||
            !price
        ) {
            return res.status(400).json({
                success: false,
                message: "Incomplete information"
            });
        }

        quantity_buying = Number(quantity_buying);
        price = Number(price);


        const int_selling = await Order.find({
            side: 'SELL',
            product: product_id,
            price: { $lte: price },
            status: { $ne: 'FILLED' }
        }).sort({
            price: 1,
            createdAt: 1
        });

        let remainingQuantity = quantity_buying;

        const orders_to_delete = [];

        for (let i = 0; i < int_selling.length; i++) {

            if (remainingQuantity <= 0) break;

            const currOrder = int_selling[i];

            const availableQuantity =
                currOrder.quantity -
                currOrder.filledQuantity;

            if (availableQuantity <= 0) continue;

            const tradedQuantity = Math.min(
                remainingQuantity,
                availableQuantity
            );


            currOrder.filledQuantity += tradedQuantity;

            if (
                currOrder.filledQuantity ===
                currOrder.quantity
            ) {

                currOrder.status = 'FILLED';

                orders_to_delete.push(currOrder._id);

            } else {

                currOrder.status = 'PARTIAL';

                await currOrder.save();
            }


            let buyerOwnership = await Ownership.findOne({
                ownedBy: user_id,
                productOwned: product_id
            });

            if (!buyerOwnership) {

                buyerOwnership = await Ownership.create({
                    ownedBy: user_id,
                    productOwned: product_id,
                    amountOwned: tradedQuantity
                });

            } else {

                buyerOwnership.amountOwned += tradedQuantity;
                await buyerOwnership.save();
            }

            remainingQuantity -= tradedQuantity;
        }


        if (orders_to_delete.length > 0) {

            await Order.deleteMany({
                _id: { $in: orders_to_delete }
            });
        }


        if (remainingQuantity > 0) {

            await Order.create({
                user: user_id,
                product: product_id,
                side: 'BUY',
                quantity: remainingQuantity,
                price: price,
                filledQuantity: 0,
                status: 'OPEN'
            });
        }

        return res.status(200).json({
            success: true,
            message: "Buy order processed successfully"
        });

    }
    catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = {
    sellProduct,
    buyProduct
};

