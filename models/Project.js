const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'პროექტის სათაური სავალდებულოა'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'პროექტის აღწერა სავალდებულოა'],
      trim: true
    },
    category: {
      type: String,
      trim: true,
      default: 'frontend'
    },
    technologies: {
      type: String,
      trim: true,
      default: ''
    },
    githubUrl: {
      type: String,
      trim: true,
      default: ''
    },
    liveDemoUrl: {
      type: String,
      trim: true,
      default: null
    }
  },
  {
    timestamps: true,
    collection: 'Projects'
  }
);

const Project = mongoose.model('Project', projectSchema, 'Projects');

module.exports = Project;
