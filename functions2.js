// TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(one, two, three){
  return  one*two*three;
}
let numbers = multiply(2, 4, 6);
console.log(numbers);

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a number of minutes as an argument and returns the amount in seconds. ***Do not use a console.log() inside of the function***
let convertToSeconds = function(minutes){
  return 60*minutes;
};
let seconds = convertToSeconds(2);
console.log(seconds);

// TODO: Create a function called fahrenheitToCelsius that takes the temperature as an parameter and returns the equivalent temperature in Celsius. ***Do not use aconsole.log() inside of the function***
function fahrenheitToCelsius(temperature){
  return (temperature - 32) * 5/9;
}
let celsius = fahrenheitToCelsius(32);
console.log(celsius);

// TODO: Create a function that takes a string as a parameter and returns the reverse of the string. ***Do not use a console.log() inside of the function ***
function reverseString(string){
  return string.split("").reverse().join("");
}
let reversed = reverseString("Unathi");
console.log(reversed);

// TODO: Create a function that takes in a string and returns the number of Vowels in the sentence. E.g. countVowels(‘Javascript’)//output =3***Do not use a console.log() inside of the function***
function vowelString(string){
  let count = 0;
  let vowels = "aeiou";
  for (let letter of string.toLowerCase()){
    if (vowels.includes(letter)){
      count++;
    }
  }
   return count;
}
let vowelsInWord = vowelString("Unathi");
console.log(vowelsInWord);

// TODO: Create a “isPrime” function that takes a number as a parameter and returns true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers
function isPrime(number){
  if (number <= 1) {
    return false;
  }
  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false;
    }
  }
  return true;
}
console.log(isPrime(6));
console.log(isPrime(12));
console.log(isPrime(13));
console.log(isPrime(3));






