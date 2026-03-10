const express = require("express");
const path = require('path');
const posts = require('./routes/posts');
const port = process.env.PORT || 8000;
const logger = require('./middleware/logger.js');
const notFound = require('./middleware/notFound.js');
const errorHandler = require('./middleware/error.js');


const app = express();


//Body parser middleware   
app.use(express.json());//this will help to submit raw json
app.use(express.urlencoded({extended : false}));//this will allow us to send formed data

//Logger middleware
app.use(logger);

//setup statis folder
app.use(express.static(path.join(__dirname, 'public')));

//Routes
app.use('/api/posts', posts);

//Not found middleware
app.use(notFound);

//Error handler
app.use(errorHandler);

app.listen(port,()=>console.log(`Server is listening on port ${port}`));