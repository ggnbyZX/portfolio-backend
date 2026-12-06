const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'უნარის დასახელება სავალდებულოა'],
      trim: true
    },
    level: {
      type: String,
      required: [true, 'უნარის დონე სავალდებულოა'],
      trim: true
    },
    percentage: {
      type: Number,
      min: [0, 'პროცენტი არ შეიძლება იყოს 0-ზე ნაკლები'],
      max: [100, 'პროცენტი არ შეიძლება აღემატებოდეს 100-ს'],
      default: 75
    },
    category: {
      type: String,
      trim: true,
      default: 'general'
    }
  },
  {
    timestamps: true,
    collection: 'skills'
  }
);

const Skill = mongoose.model('Skill', skillSchema);

module.exports = Skill;
