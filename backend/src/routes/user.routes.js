const {registerUser, loginUser} = require('../controllers/user.login');
const {
    addNewProduct,
    listProductsOwned
} = require('../controllers/product');
const {
    sellProduct,
    buyProduct
} = require('../controllers/orders');

const {authenticate} = require('../middleware/auth.middleware');
const { getAllProducts } = require('../controllers/product');



const express = require('express');
const router = express.Router();

router.post('/login', loginUser);
router.post('/register', registerUser);
router.get('/listProductsOwned', authenticate, listProductsOwned);
router.post('/addNewProd', authenticate, addNewProduct);
router.post('/sellProduct', authenticate, sellProduct);
router.post('/buyProduct', authenticate, buyProduct);
router.get('/products', authenticate, getAllProducts);

module.exports = router;
