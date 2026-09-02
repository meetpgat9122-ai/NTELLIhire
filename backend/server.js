require('dotenv').config({
    path: __dirname + '/.env'
});
console.log("JWT SECRET:", process.env.JWT_SECRET);
// const express=require('express');
// const app=express();

// app.use(express.json()); 

// const questionroutes = require('./src/routes/questionroutes');

// app.use("/api", questionroutes);

// const PORT = 5001;

// app.use(express.json()); 

// const connectDB = require('./src/config/db');
// connectDB();

// const logger = require('./src/middleware/logger');

// app.use(logger);


// const testroutes = require("./src/routes/testroutes");
// app.use("/api", testroutes);


// const userroutes = require('./src/routes/userroutes');
// app.use("/api", userroutes);

// const interviewroutes = require('./src/routes/interviewroutes');
// app.use("/api", interviewroutes);

 
// // creating first api
// app.get("/", (req, res) => {
//     res.send("Welcome to IntelliHire API");
// });

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });


const express = require('express');
const app = express();

//require('dotenv').config();

const PORT = 5001;

app.use(express.json());

const connectDB = require('./src/config/db');
connectDB();

const logger = require('./src/middleware/logger');

app.use(logger);

const testroutes = require("./src/routes/testroutes");
app.use("/api", testroutes);

const userroutes = require('./src/routes/userroutes');
app.use("/api", userroutes);

const interviewroutes = require('./src/routes/interviewroutes');
app.use("/api", interviewroutes);

const questionroutes = require('./src/routes/questionroutes');
app.use("/api", questionroutes);

const attemptroutes = require('./src/routes/attemptroutes');
app.use("/api", attemptroutes);

const answerroutes = require('./src/routes/answerroutes');
app.use("/api", answerroutes);

const resultroutes = require('./src/routes/resultroutes');
app.use("/api", resultroutes);

const aiRoutes = require("./src/routes/aiRoutes");
app.use("/api/ai", aiRoutes);


app.get("/", (req, res) => {
    res.send("Welcome to IntelliHire API");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});