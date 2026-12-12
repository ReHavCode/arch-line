

// * Import static page datas
const staticPagesData = require("../../data/static-pages.data");

const express = require("express");

const router = express.Router();

router.get("/" , (req , res) => {
    res.render("contact" , staticPagesData.contact);
});

module.exports = router;

