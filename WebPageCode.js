let countGuess = 0;
let arrGuesses = [ "#####", "#####", "#####", "#####", "#####" ];
let correctGuess = "TRUTH";
        
// when the button gets pressed
function validateForm(){

    let word = document.getElementById("txtGuess").value;
    let guess = word.toUpperCase();
    console.log(guess);
    
    // check to make sure that the word is a five letter word
    if (guess.length == 5){
        // if this isn't the last guess and also isn't the correct guess
        if ( countGuess < 4 && guess != correctGuess){
                    
            let finalGuess = "";
                    
            // loop 5 times
            for (let i = 0; i < 5; i++){
                // if the letter equals the correct letter in the correct guess
                if ( guess[i] == correctGuess[i] ){
                    finalGuess += guess[i].bold();
                } else { // if the letter does not equal the same positioned letter of the correct guess
                    // if the character still appears in the word
                    if ( correctGuess.includes(guess[i]) ){
                        finalGuess += guess[i].italics();
                    } else { // the character does not appear in the word
                        finalGuess += guess[i];
                    }
                }
            }
            
            // set the current guess to the guess the user input
            arrGuesses[countGuess] = finalGuess;
            // increase what guess the player is on
            countGuess += 1;
            // update the text
            showGuess();
                
        } else { // if this is either the last guess or the correct guess
            let finalGuess = "";
            // loop 5 times
            for (let i = 0; i < 5; i++){
                // if the letter equals the correct letter in the correct guess
                if ( guess[i] == correctGuess[i] ){
                    finalGuess += guess[i].bold();
                } else { // if the letter does not equal the same positioned letter of the correct guess
                    // if the character still appears in the word
                    if ( correctGuess.includes(guess[i]) ){
                        finalGuess += guess[i].italics();
                    } else { // the character does not appear in the word
                        finalGuess += guess[i];
                    }
                }
            }
            arrGuesses[countGuess] = finalGuess;
            //arrGuesses[countGuess] = guess[0].italics()+guess[1]+guess[2]+guess[3]+guess[4];
            countGuess += 1;
                    
            // hide and unhide what needs to be hidden
            document.getElementById("btnGuess").hidden = true;
            document.getElementById("btnRetry").hidden = false;
            document.getElementById("divResult").hidden = false;
                    
            // check if the guess is correct
            if ( guess == correctGuess){
                document.getElementById("divResult").textContent = "**You** Win!"
            } else { // the guess is not correct
                document.getElementById("divResult").textContent = "You Lose...!"
            }

            showGuess();
        }
    }
}

// Set the guess text
function showGuess(){
    document.getElementById("divGuesses").innerHTML = "|"+arrGuesses[0]+"|\n|"+arrGuesses[1]+"|\n|"+arrGuesses[2]+"|\n|"+arrGuesses[3]+"|\n|"+arrGuesses[4]+"|";
}

// Restart the game
function retryGame(){
    countGuess = 0;
    arrGuesses = [ "#####", "#####", "#####", "#####", "#####" ];
    document.getElementById("btnGuess").hidden = false;
    document.getElementById("btnRetry").hidden = true;
    document.getElementById("divResult").hidden = true;
    showGuess();
}

showGuess();