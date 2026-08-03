function celebrate(nextPage) {

    confetti({

        particleCount: 200,

        spread: 120,

        origin: { y: 0.6 },

        colors: ["#4DA6FF", "#6EC6FF", "#A8D8FF", "#FFFFFF"],

        shapes: ["heart"]

    });

    setTimeout(function () {

        window.location.href = nextPage;

    }, 1200);

}

function nextPage(page) {
    window.location.href = page;
}

function wrongAnswer() {

    document.body.innerHTML = `

    <div class="container">

        <h1> Are you sure?</h1>

        <p>

        I don't think that's the answer you meant...

        <br><br>

        Have another look at us.

        </p>

       <div class="gallery">

<img id="slideshow" src="images/pic1.jpg" class="memory">

</div>

        <p>

Still sure? 🥺

<br><br>

I mean...

look at those two cuties.

<br><br>

One of them spent hours making this website for you.

<br><br>

The other one just clicked "No."


</p>

        <button onclick="location.reload()">

            I'm sorry oinky I had to click this only cause you asked me to, to show off your coding skills.

        </button>

    </div>

    `;
    
    startSlideshow();
    sadRain() ;
}
const photos = [
    "images/pic1.jpg",
    "images/pic2.jpg",
    "images/pic3.jpg",
    "images/pic4.jpg",
    "images/pic5.jpg",
    "images/pic6.jpg",
    "images/pic7.jpg"
];

let currentPhoto = 0;

function startSlideshow() {

    const image = document.getElementById("slideshow");

    setInterval(function () {

        currentPhoto++;

        if (currentPhoto >= photos.length) {
            currentPhoto = 0;
        }

        image.src = photos[currentPhoto];

    }, 3000);

}
function blueHearts(nextPage) {

    confetti({

        particleCount: 250,

        spread: 120,

        origin: { y: 0.6 },

        colors: ["#3B82F6", "#60A5FA", "#93C5FD", "#DBEAFE"],

        shapes: ["heart"]

    });

    setTimeout(function () {

        window.location.href = nextPage;

    }, 1500);

}
function sadRain() {

    const emojis = ["🥺", "💔", "☹️"];

    setInterval(function () {

        const emoji = document.createElement("div");

        emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        emoji.style.position = "fixed";

        emoji.style.left = Math.random() * window.innerWidth + "px";

        emoji.style.top = "-50px";

        emoji.style.fontSize = "35px";

        emoji.style.pointerEvents = "none";

        emoji.style.zIndex = "9999";

        document.body.appendChild(emoji);

        let y = -50;

        const fall = setInterval(function () {

            y += 5;

            emoji.style.top = y + "px";

            if (y > window.innerHeight) {

                clearInterval(fall);

                emoji.remove();

            }

        }, 20);

    }, 400);

}