var express = require("express");
var router = express.Router();
require('dotenv').config();
let API_KEY = process.env.API_KEY;

router.get("/movies", (req, res) => {
  fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`)
    .then((response) => response.json())
    .then((data) => res.json(data));
});
module.exports = router;
