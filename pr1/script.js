document.getElementById("heartBtn").onclick = function() {
    document.getElementById("page1").style.display="none";
    document.getElementById("page2").style.display="block"; 

};

document.getElementById("startBtn").onclick = function() {

    document.getElementById("page2").style.display = "none";

    document.getElementById("page3").style.display = "block";

    updateHearts();

    updateReasonText();

};

let currentReason = 1;

document.getElementById("nextBtn").onclick = function() {

    if (currentReason < 10) {

        currentReason = currentReason + 1;

        updateHearts();

        updateReasonText();

    }

    else {

        document.getElementById("page3").style.display = "none";

        document.getElementById("page4").style.display = "block";

        setInterval(createFloatingHeart, 800);

    }

};

function updateHearts() {

    let container = document.getElementById("heartsContainer");

    container.innerHTML = "";

    for (let i = 1; i <= 10; i++) {

        let heart = document.createElement("img");

        if (i <= currentReason) {
            heart.src = "images/pinkheart.png";
        }

        else {
            heart.src = "images/greyheart.png";
        }

        heart.style.width = "50px";

        container.appendChild(heart);

    }

}

let reasons = [

"I love how ambitious you are",

"I love how safe I feel with you",

"I love how hardworking you are",

"I love how you support me",

"I love your kindness",

"I love how dedicated you are",

"I love our connection",

"I love how comfortable I am with you",

"I love how serious you are about us",

"And because somehow, you became my favorite person"

];

function updateReasonText() {

    document.getElementById("reasonText").innerText =
    reasons[currentReason - 1];

}

function createFloatingHeart() {

    let heart = document.createElement("img");

    heart.src = "images/pinkheart.png";

    heart.style.position = "absolute";

    heart.style.width = "20px";

    heart.style.left = Math.random() * 350 + "px";

    heart.style.top = "550px";

    heart.style.opacity = "0.7";

    heart.style.pointerEvents = "none";

    document.getElementById("floatingHearts").appendChild(heart);

    heart.animate(

        [

            { transform: "translateY(0px)", opacity: 0.7 },

            { transform: "translateY(-400px)", opacity: 0 }

        ],

        {

            duration: 3000,

            iterations: 1

        }

    );

    setTimeout(function() {

        heart.remove();

    }, 3000);

}


document.getElementById("closeBtn").onclick = function() {

    window.close();

};