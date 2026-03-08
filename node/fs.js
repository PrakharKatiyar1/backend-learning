const fs = require("fs");
fs.writeFile("data.txt", "Hello worls", (err)=>{
  if(err)throw err;
  console.log("file created");
});
fs.readFile("data.txt", "utf8", (err, data)=>{
  if(err){
    console.log(err);
  }
  else{
    console.log(data);
  }
});
fs.appendFile("data.txt", "hello 2nd time", (err)=>{
  if(err) throw err;
});

// for reading file sync
const data = fs.readFileSync("data.txt", "utf8");
console.log(data);