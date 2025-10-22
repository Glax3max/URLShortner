const express = require("express");
const { handleLongUrl, handleShortUrl } = require("../controllers/urls");
const router = express.Router();

router.post("/",handleLongUrl);
router.get("/:shortId",handleShortUrl);

module.exports = router;