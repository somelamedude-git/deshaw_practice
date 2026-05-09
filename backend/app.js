const express = require('express');
const cors = require('cors');
const router = require('./src/routes/user.routes');

const app = express();

app.use(cors({ 
    origin: '*',
}));

app.use(express.json({
    limit: "10kb", 

}));

app.use('/user', router)

module.exports = {
    app
}