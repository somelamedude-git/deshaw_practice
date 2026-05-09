const { app } = require('./app.js');
const connectDB  = require('./src/db/db.js');

require('dotenv').config();


connectDB()
.then(()=>{
    app.listen(process.env.PORT, ()=>{
        console.log(process.env.PORT)
    })
})
.catch((err)=>{
    console.error("Mongo DB connection failed");
})
