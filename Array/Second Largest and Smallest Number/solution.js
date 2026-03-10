// Largest Element -



// function SecondLargestElement(arr){
//  arr.sort((a,b)=>(a-b));
//  return (arr[arr.length-2]);
// }
// function SecondSmallestElement(arr){
//     arr.sort((a,b)=>(a-b));
//     return (arr[1]);
// }
//Fail in case of Duplicate Elelemts, 
//Time Complexity  O(NlogN)



// Without Sort
function SecondLargestElement(arr){
    let LargestElement=-Infinity;
    let SecondLargestElement=-Infinity;
    for(let i=0;i<arr.length;i++){
       if(arr[i]>LargestElement){
        SecondLargestElement=LargestElement
        LargestElement=arr[i];
       }
       else if(arr[i]>SecondLargestElement && arr[i]!=LargestElement){
        SecondLargestElement=arr[i];
       }
    }
   return SecondLargestElement;
   }


   function SecondSmallestElement(arr){
    let first=Infinity;
    let Second=Infinity;
    for(let num of arr){
        if(num<first){
            Second=first;
            first=num;
        }
        else if(num<Second && num !=first){
         Second=num;
        }
    }
    return Second;
       
       
   }


   let arr=[100,2,3,-1,-4,4,5,6,7,8,8,100,45];
  console.log( SecondLargestElement(arr));
  console.log(SecondSmallestElement(arr));