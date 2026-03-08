//promise
// Promise (JavaScript) — Simple Definition
// A Promise in JavaScript is an object that represents the eventual result of an asynchronous operation.
// It represents a value that may be available now, later, or never.

// Simple Meaning
// A Promise is a guarantee that a task will finish in the future, either:
// successfully, or with an error.


const myPromise = new Promise((resolve, reject) =>{
  const success = true;
  if(success){
  setTimeout(()=>{
    resolve("Data fetched successfully");
  }, 2000);
}
else{
 reject("Data not fetched successfully");
}

})
myPromise
.then(data=>{
  console.log(data);
})
.catch(err=>
  { console.log(err);
})

//promise all--wait for ALL promises
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);

Promise.all([p1,p2])
.then(values =>{
  console.log(values);
});

