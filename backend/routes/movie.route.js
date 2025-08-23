import express from 'express';
import { getTrendingMovies} from '../controllers/movie.controller.js';
import { testing } from '../controllers/movie.controller.js';
const router  = express.Router();

router.get('/trending', getTrendingMovies);
router.get('/testing', testing);

export default router;