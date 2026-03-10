let posts =[
  {id:1, title: 'one'},
  {id:2, title: 'two'},
  {id:3, title: 'three'}
];

const getPosts = (req, res, next)=>{
  const limit = parseInt(req.query.limit);
  if(!isNaN(limit) && limit > 0){
    return res.status(200).json(posts.slice(0, limit));
  }
  else{
    res.status(200).json(posts);
  }
};

const getPost = (req, res, next)=>{
  const id = parseInt(req.params.id);
  const post = posts.find((post)=>post.id === id);
  if(!post){
    const error = new Error(`A post with the id ${id} was not found`);
    error.status = 404;
    return next(error);
    //return res.status(404).json({msg: `A post with the id ${id} was not found`});
    //we are using return as we dont want to execute the below line if the condition is true
    //if we don't want to use return simply write the below line in else condition
   
  }
  
    res.status(200).json(post);
};

const createPost = (req, res, next)=>{
if(!req.body || !req.body.title){
    //return res.status(400).json({ msg : 'Please include a title'});//400 means client error
    const error = new Error(`Please include a title`);
    error.status = 400;
    return next(error);
  }
  const newPost = {
    id: posts.length + 1,
    title : req.body.title
  };
  posts.push(newPost);
  res.status(201).json(posts);//201 means success and also something was created
};

const updatePost = (req, res, next)=>{
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if(!post){
    return res.status(404).json({msg: `1 The post with id: ${id} doesn't exist`});
  }
  post.title = req.body.title;
  res.status(200).json(posts);
}

const deletePost = (req, res, next)=>{
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if(!post){
    return res.status(404).json({msg: `The post with id :${id} does not exist`});
  }
  posts = posts.filter((post)=>post.id !== id);
  res.status(200).json(posts);
};

module.exports = {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost
};