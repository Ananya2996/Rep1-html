const express = require("express");
const path = require("path");
const blogs = require("../data/blogs");
const router = express.Router();

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../templates/index.html"));
});

router.get("/blog", (req, res) => {
  blogs?.forEach((e) => {
    console.log(e.title);
  });

  res.sendFile(path.join(__dirname, "../templates/bloghome.html"));
});

module.exports = router;
// This exports your router so it can be used in another file (usually index.js or app.js where you set up your main Express server).
