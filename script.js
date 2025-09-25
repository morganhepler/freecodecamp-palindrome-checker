const checkButton = document.getElementById("check-btn");
const textInput = document.getElementById("text-input");
const result = document.getElementById("result");

checkButton.addEventListener("click", checkPalindrome);

// Checks if input value is a Palindrome
function checkPalindrome() {

  // Declare variables
  let isPalindrome = null;
  const textValue = textInput.value;
  const inputCharArray = makeCharArray(textValue);

  // Check if value has been inputed
  if (textValue === "") {
    alert("Please input a value");
    return;
  }

  else {

    // Check if input is single character
    if (inputCharArray.length === 1) {
      isPalindrome = true;
      result.innerText = `${textValue} is a Palindrome`;
    }

    else {

      // Results
      isPalindrome = compareCharacters(inputCharArray);
      if (isPalindrome) {
        result.innerText = `${textValue} is a Palindrome`;
      } 
      else {
        result.innerText = `${textValue} is not a Palindrome`;
      }
    }
  }
}

// Makes input an array of characters
function makeCharArray(input) {
  const editedInput = input.toLowerCase().replace(/[^a-z0-9]/g, "");
  return [...editedInput];
}
  
// Compares the characters of the input array
function compareCharacters(inputArray) {
  let charMatch = null;
  for (let i = 0; i < inputArray.length/2; i++) {
    if (inputArray[i] === inputArray[inputArray.length - (i+1)]) {
      charMatch = true
    }
    else {
      charMatch = false;
      break;
    }
  }
  return charMatch;
}