const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateAccessToken = (user)=>{
    return jwt.sign(
        {
        id: user._id,
        email: user.email,
        username: user.username
    },
    process.env.ACCESS_SECRET_TOKEN,
    { expiresIn: '50m'}
);
};

module.exports = {
    generateAccessToken
}