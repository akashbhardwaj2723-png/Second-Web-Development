
// let getProduct=async()=>{
  // let firstresponce= fetch('https://dummyjson.com/products')
//  let finalresult= firstresponce.json();
// //  console.log(firstresponce.Product);
// console.log(finalresult.products);
// console.log("haii i am akash"); 
// }

// getProduct();
console.log("ahhhhhhhhhhha");

let getProduct=()=>{
  fetch('https://dummyjson.com/products')
 .then((res)=>res.json())
 .then((finalresult)=>{
   let {products}=finalresult;
  console.log(products);
  
 })
}
// console.log("haii i am akash");
