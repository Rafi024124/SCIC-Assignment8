
//Problem 1: Reverse a String

function reverseString(str) {
    
   //const arr =  str.split("");

   //console.log(arr);
   let reversedStr = "";
   for( let i=str.length-1; i >= 0 ; i-- ){
     reversedStr = reversedStr + str[i];
   }
   
   console.log(reversedStr);
   


}

reverseString("hello")

//Problem 2: Count Vowels in a String
function countVowel(str){
  let count = 0;
    for(let i = 0; i< str.length; i++){
        if( str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u" || str[i] == "A" || str[i] == "E" || str[i] == "I" || str[i] == "O" || str[i] == "U"){
            count++;
        }
        
    }

    console.log(count);
    
}

countVowel("aaeiouyeioujjjjjj")

//Problem 3: Check for Palindrome
function checkPalindrome(str){

    let start = 0;
    let end = str.length-1;

    for(let i =0 ; i< str.length/2; i++){
        if(str[start] !== str[end] ){
            console.log("not a palindrome");
             return;
        }
        start ++;
        end--;
    }

    console.log(`the string ${str} is a palindrome`)
 
}

checkPalindrome("12321")


//Problem 4: Find the Maximum Number

function findMax(num){
    let Max = num[0];
    for(let i=1; i< num.length; i++){
      if(num[i] > Max){
        Max = num[i];
      }
    }

    console.log("The maximum number is ",Max);
    
}

findMax([5,7,2,10,9])


//Problem 5: Remove Duplicates from an Array

function removeDuplicates(num) {
    let unique = [];

    for (let i = 0; i < num.length; i++) {
        let found = false;

        for (let item of unique) {
            if (item == num[i]) {
                found = true;  
                break;         
            }
        }

        if (!found) {
            unique.push(num[i]); 
        }
    }

    console.log(unique);
}

removeDuplicates([1,1,1,2,3,3,4,4,4])

//Problem 6: Sum of All Numbers in an Array

function sumArray(num){
  let sum=0;
  for(let i=0; i< num.length; i++){
    sum+= num[i];
  }

   console.log(sum);
   
}

sumArray([1,1,1,2,3,4])


//Problem 7: Find Even Numbers in an Array

function findEven(num){
     let evenArr = [];
    for(let i=0; i<num.length; i++){
        if(num[i]%2==0){
           evenArr.push(num[i])
        }
    }

    console.log(evenArr);
    
}

findEven([1,2,3,4,5,6,7,8,9,10])

//Problem 8: Capitalize First Letter of Each Word

function CapitalizeFirstLetter(str){

 let arr = str.split(" ");
 console.log(arr);
 
 let newArr = [];
 for( let item of arr){
    newArr.push(item.charAt(0).toUpperCase() + item.slice(1))
 }

 let newStr= newArr.join(" ");

 console.log(newStr);
 


}

CapitalizeFirstLetter("hello world")


//Problem 9: Find the Factorial of a Number


function findFactorial(num){
 let fact = 1;
 for(let i = num; i > 0; i--){
    fact*=  i;
    
 }

 console.log(fact);
 

}

findFactorial(5)

//Problem 10: PingPong Challenge

function pingPong(){
    for(let i=1; i<=20; i++){
        if(i%3==0 && i%5 != 0){
            console.log("Ping");
            
        }
        else if(i%5 == 0 && i%3!=0){
            console.log("Pong");
            
        }
        else if(i%3==0 && i%5 == 0){
            console.log("PingPong");
            
        }
        else{
            console.log(i);
            
        }
    }
}

pingPong();