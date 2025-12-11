// create a function to add an audio element to the HTML div
function addAudio(){
    // create a new audio HTML element
    let audioElem = document.createElement("audio");
    // set the id so we can work with the audio element in other functions
    audioElem.setAttribute("id", "myAudio");
    // make sure you use your sound file name here you can use the us-lab-background.mp3 for testing - make sure the sound file is in the same folder as your html/js files
    audioElem.setAttribute("src", "66085__calmarius__ufo.wav");
    // this adds the control dashboard to show that the audio file is working
    audioElem.setAttribute("controls", "controls");

    // add the new audio element to the empty div in our HTML
    document.getElementById("divAudio").appendChild(audioElem);

    // hide the add audio button
    document.getElementById("btnAddAudio").hidden = true;

    // unhide the play/pause buttons
    document.getElementById("btnPlayAudio").hidden = false;
    document.getElementById("btnPauseAudio").hidden = false;
}

// function to play the audio
function playAudio(){
    let audio = document.getElementById("myAudio");
    audio.play();
}

// function to pause the audio
function pauseAudio(){
    let audio = document.getElementById("myAudio");
    audio.pause();
}