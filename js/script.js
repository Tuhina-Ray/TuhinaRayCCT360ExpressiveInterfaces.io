let tiredness = 50; // tiredness variable, start at 50 , full is 100

//variables
const intro = document.getElementById("intro");
const playButton = document.getElementById("play");
const meterFill = document.getElementById("meter-fill");

const bedroom = document.getElementById("bedroom");
const thoughtsScene = document.getElementById("thoughts");

const sheepScene = document.getElementById("sheep-scene");
const sheep = document.getElementById("sheep");

const backButton = document.getElementById("back"); //instantiate back button


//play button click
playButton.addEventListener("click", function () {
    intro.classList.add("hidden"); // call css and hide intro box

    //play night ambience
    const nightSound = new Audio("sounds/night.mp3");
    nightSound.loop = true; 
    nightSound.play();
    
    setInterval(drain, 1000);// begin tiredness meter, run drain every 1 second
});

//drain tiredness bar 
function drain() {

    //if the tiredness is over 0, drain by one 
    if (tiredness > 0) {
        tiredness = tiredness - 1;
    }
    updateMeter();
}

//update appearnce to match tiredness variable
function updateMeter() {
    meterFill.style.width = tiredness + "%";
}



//INTRUSIVE THOUGHTS FUNCTIONS

//list of thoughts
const thoughtList = ["Did I lock the door?", "What was that noise?","I have to wake up in 5 hours", "Did I reply to that email?","Why did I say that 4 years ago?","Is the stove on?"];

let thoughtSpawner;

// when user clicks bed
document.getElementById("bed").addEventListener("click", function () {
    //play bed rustling sound
    const bedRustle = new Audio("sounds/bed.mp3");
    bedRustle.play();

    //display backbutton 
    backButton.style.display = "block";

    
    bedroom.style.display = "none";//hide bedroom
    thoughtsScene.style.display = "block"; // call css display thoughts
    thoughtSpawner = setInterval(addThought, 1000); // spawn new thought every 1 seconds
});

backButton.addEventListener("click", leaveThoughts); // When back button is click called leave thoughts function

//when back button is clicked hide all other scenes except for the main bedroom
function leaveThoughts() {
    clearInterval(thoughtSpawner);   // stop new thoughts

    thoughtsScene.style.display = "none";
    sheepScene.style.display = "none";
    backButton.style.display = "none";
    bedroom.style.display = "block";
}


function addThought() {
    const thought = document.createElement("p"); //calls css to instantiate a thought

    // pick a random thought from the list
    const number = Math.floor(Math.random() * thoughtList.length); // pick a number between 0-1, multiply by length of list and round down (only way in java to get a random num within a range)
    thought.textContent = thoughtList[number]; // retrieve thought from list and put it in place of p 

    //pick a random position between 17-68% vertical and 0-70% horizontal of the screen 
    thought.style.top = 17 + Math.random() * 68 + "%";
    thought.style.left = 0 + Math.random() * 70 + "%";

    thoughtsScene.appendChild(thought); // add the thought to the scene

    //when a thought is clicked
    thought.addEventListener("click", function () {

        //play click sound 
        const click = new Audio("sounds/click.mp3");
        click.play();

        thought.remove();//remove the thought from screen 
        tiredness = Math.min(tiredness + 8, 100);//increase tiredness
        updateMeter();

        //if tiredness meter is full go to Fall asleep scene
        if (tiredness === 100) {
            leaveThoughts();
            fallAsleep(); 
        }
    });

    setTimeout(function () { thought.remove(); }, 3000); // remove thought after 3 seconds
}



//SHEEP FUNCTIONS


//when user clicks window, go to window scene, hide everything else
document.getElementById("window").addEventListener("click", function () {
    bedroom.style.display = "none";
    sheepScene.style.display = "block";
    backButton.style.display = "block";
    sheep.style.visibility = "visible";
});


//when user clicks sheep
sheep.addEventListener("click", function () {
    //play sheep noise
    const sheepSound = new Audio("sounds/sheep.mp3");
    sheepSound.play();

    sheep.style.visibility = "hidden"; // sheep has been clicked so hide it

    //update tiredness meter
    tiredness = Math.min(tiredness + 8, 100);
    updateMeter();

    // if tiredness is 100 go to fell asleep scene
    if (tiredness === 100) {
        leaveThoughts();
        fallAsleep();
    }
});

// make the sheep reappear on the next animation iteration
// this is if the user is unable to click the sheep it reappears anyways
sheep.addEventListener("animationiteration", function () {
    sheep.style.visibility = "visible";
});

//notes on logic: this way the program uses one sheep repeately instead of creating a bunch of new
//instances, but it makes it appear as thought new sheep are spawning. This is different from the thoughts 
// as new instances are required for each thought (variation in position and thought content)



// ASLEEP
const asleepScene = document.getElementById("asleep");

function fallAsleep() {
    leaveThoughts();   // stops the minigames
    asleepScene.style.display = "block"; //displays the asleep scene
}

//when user clicks the screen
asleepScene.addEventListener("click", function () {
    //play twinkle noise
    const twinkle = new Audio("sounds/twinkle.mp3");
    twinkle.play();
});