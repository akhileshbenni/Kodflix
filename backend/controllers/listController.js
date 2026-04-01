const List = require('../models/List');

const getUserList = async (req, res) => {
  try {
    const list = await List.findOne({ userId: req.user.id });
    if (!list) return res.status(404).json({ message: 'List not found' });
    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const addMovieToList = async (req, res) => {
  const { movieId, title, poster_path, backdrop_path } = req.body;
  try {
    const list = await List.findOne({ userId: req.user.id });
    if (!list) return res.status(404).json({ message: 'List not found' });

    const movieExists = list.movies.find(m => m.movieId === movieId);
    if (movieExists) return res.status(400).json({ message: 'Movie already in list' });

    list.movies.push({ movieId, title, poster_path, backdrop_path });
    await list.save();

    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const removeMovieFromList = async (req, res) => {
  const { movieId } = req.params;
  try {
    const list = await List.findOne({ userId: req.user.id });
    if (!list) return res.status(404).json({ message: 'List not found' });

    list.movies = list.movies.filter(m => m.movieId !== movieId);
    await list.save();

    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getUserList, addMovieToList, removeMovieFromList };
