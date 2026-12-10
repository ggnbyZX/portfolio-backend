const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'სახელი (firstName) სავალდებულოა'],
      trim: true
    },
    lastName: {
      type: String,
      required: [true, 'გვარი (lastName) სავალდებულოა'],
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'ასაკი სავალდებულოა'],
      min: [0, 'ასაკი არ შეიძლება იყოს უარყოფითი რიცხვი']
    },
    position: {
      type: String,
      required: [true, 'პოზიცია სავალდებულოა'],
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      trim: true
    },
    location: {
      type: String,
      trim: true,
      default: 'თბილისი, საქართველო'
    },
    bio: {
      type: String,
      trim: true
    },
    githubUrl: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    collection: 'Users'
  }
);

const User = mongoose.model('User', userSchema, 'Users');

module.exports = User;
