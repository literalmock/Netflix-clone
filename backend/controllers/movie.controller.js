import axios from "axios";
let apikey = "148b8a07";
export const getTrendingMovies = async (req, res) => {
  try {
    const response = await axios.get(`http://www.omdbapi.com/?apikey=${apikey}&t=Inception&plot=full`);
    const data = response.data;
    res.status(200).json({
      success: true,
      movies: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch movies",
      error: error.message
    });
  }
};

export const testing = async (req, res) => {
    res.json({ message: "Testing route is working" });
}