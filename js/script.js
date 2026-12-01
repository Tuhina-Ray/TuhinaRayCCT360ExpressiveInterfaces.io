let tiredness = 50; // 0 = wide awake, 100 = asleep

const intro = document.getElementById("intro");
const playButton = document.getElementById("play");
const meterFill = document.getElementById("meter-fill");
const nightSound = document.getElementById("night-sound");

const bedroom = document.getElementById("bedroom");
const thoughtsScene = document.getElementById("thoughts");

playButton.addEventListener("click", function () {
    intro.classList.add("hidden");

    const nightSound = new Audio("sounds/night.mp3");
    nightSound.loop = true; // keeps repeating
    nightSound.play();
    
    setInterval(drain, 1000);// run drain every 1 second
});

//drain tiredness bar 
function drain() {
    if (tiredness > 0) {
        tiredness = tiredness - 1;
    }
    updateMeter();
}

function updateMeter() {
    meterFill.style.width = tiredness + "%";
}



//INTRUSIVE THOUGHTS FUNCTIONS

const backButton = document.getElementById("back");

// show the moon when you enter the thoughts
document.getElementById("bed").addEventListener("click", function () {
    const bedRustle = new Audio("sounds/bed.mp3");
    bedRustle.play();
    backButton.style.display = "block";
});

backButton.addEventListener("click", leaveThoughts);

function leaveThoughts() {
    clearInterval(thoughtSpawner);   // stop new thoughts

    thoughtsScene.style.display = "none";
    sheepScene.style.display = "none";
    backButton.style.display = "none";
    bedroom.style.display = "block";
}


const thoughtList = ["Did I lock the door?", "What was that noise?","I have to wake up in 5 hours", "Did I reply to that email?","Why did I say that 4 years ago?","Is the stove on?"];

let thoughtSpawner;

document.getElementById("bed").addEventListener("click", function () {
    bedroom.style.display = "none";
    thoughtsScene.style.display = "block";
    thoughtSpawner = setInterval(addThought, 1000); // spawn new thought every 1 seconds
});

function addThought() {
    const thought = document.createElement("p");

    // pick a random thought from the list
    const number = Math.floor(Math.random() * thoughtList.length);
    thought.textContent = thoughtList[number];

    //pick a random position
    thought.style.top = 15 + Math.random() * 65 + "%";
    thought.style.left = 5 + Math.random() * 60 + "%";

    thought.addEventListener("click", function () {
        const click = new Audio("sounds/click.mp3");
        click.play();
        thought.remove();
        tiredness = Math.min(tiredness + 8, 100);
        updateMeter();

        if (tiredness === 100) {
            leaveThoughts();
            fallAsleep(); // placeholder for the last state
        }
    });

    thoughtsScene.appendChild(thought);
    setTimeout(function () { thought.remove(); }, 4000); // remove thought after 4 seconds
}




//SHEEP FUNCTIONS
const sheepScene = document.getElementById("sheep-scene");
const sheep = document.getElementById("sheep");


document.getElementById("window").addEventListener("click", function () {
    bedroom.style.display = "none";
    sheepScene.style.display = "block";
    backButton.style.display = "block";
    sheep.style.visibility = "visible";
});

sheep.addEventListener("click", function () {
    const sheepSound = new Audio("sounds/sheep.mp3");
    sheepSound.play();
    sheep.style.visibility = "hidden"; // sheep has been counted

    
    tiredness = Math.min(tiredness + 8, 100);
    updateMeter();

    if (tiredness === 100) {
        leaveThoughts();
        fallAsleep();
    }
});

// when the walk restarts, show the next sheep
sheep.addEventListener("animationiteration", function () {
    sheep.style.visibility = "visible";
});




// ASLEEP
const asleepScene = document.getElementById("asleep");

function fallAsleep() {
    leaveThoughts();   // stops the minigames
    asleepScene.style.display = "block";
}

asleepScene.addEventListener("click", function () {
    const twinkle = new Audio("sounds/twinkle.mp3");
    
    twinkle.play();
});