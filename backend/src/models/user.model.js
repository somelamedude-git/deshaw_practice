const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const saltRounds = 10;

const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },

    password:{
        type:String,
        required: true
    },

    username:{
        type: String,
        required: true,
        unique: true
    }
}, {timestamps: true});


userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, saltRounds);
  }
  next();
});


const User = mongoose.model('User', userSchema);

module.exports = { User };