const mongoose = require('mongoose');

const ListSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  movies: [{
    movieId: { type: String, required: true },
    title: { type: String },
    poster_path: { type: String },
    backdrop_path: { type: String }
  }]
}, { timestamps: true });

module.exports = mongoose.model('List', ListSchema);
