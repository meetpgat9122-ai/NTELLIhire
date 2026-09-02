const express = require("express");

const router = express.Router();

router.post("/test", (req, res) => {
    console.log(req.body);

    res.json({
        message: "Data received",
        data: req.body
    });
});

module.exports = router;