const express = require("express");
const path = require('path');
const posts = require('./routes/posts');
const port = process.env.PORT || 8000;
const logger = require('./middleware/logger.js');
const errorHandler = require('./middleware/error.js');


const app = express();


//Body parser middleware   
app.use(express.json());//this will help to submit raw json
app.use(express.urlencoded({extended : false}));//this will allow us to send formed data

//Logger middleware
app.use(logger);

//Routes
app.use('/api/posts', posts);

app.use((req, res, next) =>{
  const error = new Error('Not Found');
  error.status = 404;
  next(error);
});
//error handler
app.use(errorHandler);

app.listen(port,()=>console.log(`Server is listening on port ${port}`));