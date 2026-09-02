const express = require("express");

const router = express.Router();

const {
    evaluateCandidateAnswer
} = require("../controllers/aiController");

router.post("/evaluate", evaluateCandidateAnswer);

module.exports = router;