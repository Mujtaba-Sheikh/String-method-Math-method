// Chapter STRING METHOD
// Qno 01
var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName + " " + "! Wellcome.");

// Qno 02
var fvtMobile = prompt("Enter your favourite mobile");
var mobile = "Samsung Galaxy S6 Edge Plus";
document.write("My favourite mobile: " + mobile + " " + "Length is string: " + mobile.length + "<br>");

// Qno 03
var cont = "Pakistan";
var index = cont.indexOf("n");
document.write("String: " + cont + "<br>");
document.write("Index of 'n' : " + index);

// Qno 04
var letter = "Hello World";
var lastIndex = letter.lastIndexOf("l");
document.write("String : " + letter + "<br>");
document.write("Last Index of 'l' : " + lastIndex);

// Qno 05
var word = "Pakistani";
var char = word.charAt(3);
document.write("String " + word + "<br>");
document.write("Character at index 3 " + char + "<br>");

// Qno 06
var firstName = "Mujtaba";
var lastName = "Sheikh";
var fullName = firstName.concat(" " , lastName);
alert(fullName);

// Qno 07
var city = "Hyderabad";
var repl = city.replace("Hyder" , "Islam");
document.write("City : " + city + "<br>");
document.write("After Replacement : " + repl + "<br>");

// Qno 08
var message = "Ali and Sami are best friends. They play cricket and football together";
var andRepl = message.replaceAll("Ali and Sami are best friends. They play cricket and football together" , "Ali and Sami are best friends. They play cricket & football together");
document.write(andRepl + "<br>");

// Qno 09
var str = "492";
var num = Number(str);
document.write("Value: " + str + " <br> Type: " + typeof str + "<br>");
document.write("Value: " + num + " <br> Type: " + typeof num + "<br>");

// Qno 10
var nuts = prompt("Enter your text" , "peanuts");
var capt = nuts.toUpperCase();
document.write(capt + "<br>");

// Qno 11
var userInput = prompt("Enter any text:");
var words = userInput.split(" ");
for (var i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
}
var titleCase = words.join(" ");
document.write("User Input: " + userInput + "<br>");
document.write("Title Case: " + titleCase);

// Qno 12
var num = 35.36;
var str = num.toString();
var result = str.replace(".", "");
document.write("Number: " + num + "<br>");
document.write("Result: " + result);

// Qno 13
var username = prompt("Enter your username:");
var isValid = true;

for (var i = 0; i < username.length; i++) {
    var charCode = username.charCodeAt(i);
    if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        isValid = false;
        break;
    }
}

if (isValid) {
    document.write("Valid Username: " + username);
} else {
    alert("Please enter a valid username without special symbols [@ . , !]");
}

// Qno 14
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");
var item = userInput.toLowerCase();

if (A.includes(item)) {
    document.write(item + " is available at index " + A.indexOf(item) + " in our bakery.");
} else {
    document.write("We are sorry. " + item + " is not available in our bakery.");
}

// Qno 15
var password = prompt("Enter your password:");
function hasAlphabetsAndNumbers(str) {
    var hasAlphabet = false;
    var hasNumber = false;

    for (var i = 0; i < str.length; i++) {
        var charCode = str.charCodeAt(i);
        if ((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122)) {
            hasAlphabet = true;
        }
        if (charCode >= 48 && charCode <= 57) {
            hasNumber = true;
        }
    }

    return hasAlphabet && hasNumber;
}

if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
} else if (!isNaN(password.charAt(0))) {
    alert("Password cannot begin with a number.");
} else if (!hasAlphabetsAndNumbers(password)) {
    alert("Password must contain both alphabets and numbers.");
} else {
    document.write("Valid Password: " + password);
}

// Qno 16
var university = "University of Karachi";
var arr = university.split("");
for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}
// Qno 17
var userInput = prompt("Enter any text:");
var lastChar = userInput.charAt(userInput.length - 1);
document.write("User Input: " + userInput + "<br>");
document.write("Last Character: " + lastChar);

// Qno 18
var str = "The quick brown fox jumps over the lazy dog";
var lowerStr = str.toLowerCase();
var words = lowerStr.split(" ");
var count = 0;
for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}

document.write("Text: " + str + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");

// Chapter MATH METHOD
// Qno 01
var num = +prompt("Enter a positive integer:");
var roundVal = Math.round(num);
var floorVal = Math.floor(num);
var ceilVal = Math.ceil(num);

document.write("Number: " + num + "<br>");
document.write("Round off value: " + roundVal + "<br>");
document.write("Floor value: " + floorVal + "<br>");
document.write("Ceil value: " + ceilVal + "<br>");

// Qno 02
var num = +prompt("Enter a negative floating point number:");
var roundVal = Math.round(num);
var floorVal = Math.floor(num);
var ceilVal = Math.ceil(num);
document.write("Number: " + num + "<br>");
document.write("Round off value: " + roundVal + "<br>");
document.write("Floor value: " + floorVal + "<br>");
document.write("Ceil value: " + ceilVal + "<br>");

// Qno 03
var num = +prompt("Enter a number:");
var absoluteVal = Math.abs(num);

document.write("Number: " + num + "<br>");
document.write("Absolute value: " + absoluteVal);

// Qno 04
var randomNumber = Math.random();
var diceValue = Math.floor(randomNumber * 6) + 1;

document.write("Random dice value: " + diceValue);

// Qno 05
var randomNumber = Math.random();
var coin = Math.floor(randomNumber * 2);

if (coin === 0) {
  document.write("Random coin value: Heads");
} else {
  document.write("Random coin value: Tails");
}

// Qno 06
var randomNumber = Math.random();
var num = Math.floor(randomNumber * 100) + 1;

document.write("Random number between 1 and 100: " + num);

// Qno 07
var userInput = prompt("Enter your weight:");
var weight = parseFloat(userInput);

document.write("The weight of user is " + weight + " kilograms");

// Qno 08
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = +prompt("Guess the number between 1 and 10:");

if (userGuess === secretNumber) {
    document.write("🎉 Congratulations! You guessed the secret number: " + secretNumber);
} else {
    document.write("❌ Sorry! The secret number was: " + secretNumber);
}









