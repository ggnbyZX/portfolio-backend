const mongoose = require('mongoose');

const authSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      required: [true, 'ელ-ფოსტა (email) სავალდებულოა'],
      unique: true,
      trim: true,
      lowercase: true
    },
    password: {
      type: String,
      required: [true, 'პაროლი (password) სავალდებულოა'],
      minlength: [6, 'პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან']
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    }
  },
  {
    timestamps: true,
    collection: 'Auth'
  }
);

const Auth = mongoose.model('Auth', authSchema, 'Auth');

module.exports = Auth;
