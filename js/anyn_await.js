function getData(){ 
  const x = new Promise((resolve, reject)=>{
  const success = false; 
  if(success){
    resolve("data fetched");
  }
  else{
    reject("data not fetched");
  }
  
});
return x;
}
async function fetchData(){
  try{
    const data = await getData();
    console.log(data);
  }
  catch(err){
    console.log(err);
  }
}
fetchData();