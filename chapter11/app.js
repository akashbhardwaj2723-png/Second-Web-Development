      // alert("haiiiiii");
// console.log("haiiiiiiii");
let c=1;
let getData=()=>{
  if(c==10){
  clearInterval(myInterval)
}
console.log(c,"ahi may akash aur apppp ka welcoe karta hu ");
c++


}
// setTimeout(getData,2000);// fix time set;
 let myInterval=setInterval(getData,2000);//fix time interval again amd abain print;
 




 // may Promisese Chaining
 let ans=new Promise((res,rej)=>{
     return res();
 
    })
 let ans2=ans.then(function(){
       console.log("May first Promises");
       return new Promise((res,rej)=>{
        return res();
       })
 })
 let ans3=ans2.then(function(){
  console.log("This is may Second Promises")
      return new Promise((res,rej)=>{
        return rej();
      })
 })

 ans3.catch(function(){
  console.log("this Is May third Promises");
      return rej();
 })