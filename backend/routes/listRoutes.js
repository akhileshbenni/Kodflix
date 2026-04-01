const express = require('express');
const { getUserList, addMovieToList, removeMovieFromList } = require('../controllers/listController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', getUserList);
router.post('/add', addMovieToList);
router.delete('/remove/:movieId', removeMovieFromList);

module.exports = router;
