const {Product, Ownership} = require('../models/product.model');
const { User } = require('../models/user.model');

const addNewProduct = async(req, res)=>{
    const user_id = req.user_id;
    let {symbol, name, quantity} = req.body;
    try{
        const user = await User.findById(user_id).lean();
        if(!user){
            return res.status(404).json({
                success: false,
                message: "You are not authorized to perform this action"
            });
        }

        if(!symbol || !name || !quantity){
            return res.status(401).json({
                success: false,
                message: "Incomplete information about the product"
            })
        }

        quantity = Number(quantity);

        const new_product = await Product.create({
            symbol: symbol,
            total_quantity: quantity,
            name: name
        });

        const own = await Ownership.create({
            ownedBy: user_id,
            productOwned: new_product._id,
            amountOwned: quantity
        });

        return res.status(200).json({
            success: true,
            message: "Product successfully added and ownership assigned"
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Some internal server error"
        })
    }
}


const listProductsOwned = async (req, res) => {
    const user_id = req.user_id;

    try {

        const ownerships = await Ownership.find({
            ownedBy: user_id
        }).populate('productOwned');

        const products_owned = ownerships.map((elem) => ({
            productSymbol: elem.productOwned.symbol,
            productName: elem.productOwned.name,
            amountOwned: elem.amountOwned,
            productId: elem.productOwned._id
        }));

        return res.status(200).json({
            success: true,
            products_owned
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const showAllProducts = async(req, res)=>{
    try{
        const products = await Product.find().sort({createdAt: -1}).lean();
        return res.status(200).json({
            success: true,
            products: products
        })
    }
    catch(error){
                console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}


const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().lean();

        return res.status(200).json({
            success: true,
            products
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


module.exports = {
    addNewProduct,
    listProductsOwned,
    getAllProducts
}