const express = require('express');
const router = express.Router();
const {getPosts, getPost, createPost, updatePost, deletePost} = require('../controllers/postController.js');


//get all posts
router.get('/',getPosts);
//get single post
router.get('/:id',getPost);

//setup static server made during initial stage in server.js
//app.use(express.static(path.join(__dirname,'public')));

// app.get('/', (req, res)=>{
//   //res.send("<h1>hello world<h1>");
//   //res.send({message:"hello000  world"});
//   res.sendFile(path.join(__dirname,'public','index.html'));
// });
// app.get('/about', (req, res)=>{
//   res.sendFile(path.join(__dirname,'public','about.html'));
// });

//create new post
router.post('/',createPost);

//update post
router.put('/:id',updatePost);

//delete post
router.delete('/:id',deletePost);
module.exports = router;