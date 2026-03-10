// Largest Element -


//With Sort
// function LargestElement(){
//  let arr=[100,2,3,4,5,6,7,8,8];
//  arr.sort((a,b)=>(a-b));
//  console.log(arr[arr.length-2]);
// }
// function SmallestElement(){
//     let arr=[100,2,3,4,5,6,7,8,8];
//     arr.sort((a,b)=>(a-b));
//     console.log(arr[0]);
//    }
// LargestElement();
// SmallestElement();


//Without Sort
function LargestElement(arr){
    let LargestElement=-Infinity;
    for(let i=0;i<arr.length;i++){
       if(arr[i]>LargestElement){
        LargestElement=arr[i];
       }
    }
   return LargestElement;
   }
   function SmallestElement(arr){
      
       let SmallestElement=Infinity;
       for(let i=0;i<arr.length;i++){
          if(arr[i]<SmallestElement){
            SmallestElement=arr[i];
          }
       }
      return SmallestElement;
       
       
      }


   let arr=[100,2,3,4,5,6,7,8,8];
  console.log( LargestElement(arr));
  console.log(SmallestElement(arr));