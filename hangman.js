const POSSIBLE_WORDS = ["obdurate", "verisimilitude",
     "defenestrate", "obsequious", "dissonant", "toady", "idempotent"];
var word = "";
var guesses = ""; 
var guessCount;
const MAX_GUESSES = 6;

let newGame = function(){
    
    guessCount = MAX_GUESSES;
    let randomIndex = parseInt(Math.random()
    * POSSIBLE_WORDS.length);
    word = POSSIBLE_WORDS[randomIndex];
    guesses="";
    updatePage();

}
let updatePage = function(){
    let clueString = "";
    for(let i =0;i< word.length;i++) {
        var currentLetter = word.charAt(i);
        if(guesses.indexOf(currentLetter) >=0){
            clueString+=currentLetter+" ";
        }
        else{
            clueString += "_ ";
        }
    }
    let clue = document.getElementById("clue");
    clue.textContent = clueString;

    let guessArea = document.getElementById("guesses"); //step 4

let solved = true; //step 5

for (let i = 0; i < word.length; i++) {
    if (guesses.indexOf(word.charAt(i)) < 0) {
        solved = false;
    }
}


 if (solved) { guessArea.textContent = "Guesses: " + guesses + "   You win!";
}
else if (guessCount == 0) { guessArea.textContent = "Guesses: " + guesses + "   You lose! Word was: " + word;
}
else { guessArea.textContent = "Guesses: " + guesses;
}

    let image = document
    .getElementById("hangmanpic");
    image.src = `images/hangman${guessCount}.gif`;
}

let guessLetter = function(){
    let input = document.getElementById("guess");
    let letter = input.value;
    letter = letter.toLowerCase();
     if (word == "") { //Step 2
        input.value = "";
        return;
    }
     if (guesses.indexOf(letter) >= 0) { //step 3
        input.value = "";
        return;
    }
    let solved = true; //step 4

for (let i = 0; i < word.length; i++) {
    if (guesses.indexOf(word.charAt(i)) < 0) {
        solved = false;
    }
}

if (guessCount == 0 || solved) {
    input.value = "";
    return;
}
    if(word.indexOf(letter) < 0){
        guessCount--;
    }
    guesses+=letter;
    input.value = ""; 
    updatePage();
}