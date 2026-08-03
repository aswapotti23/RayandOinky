let progress = 0;

const messages = [

    "Installing Boyfriend... ❤️",

    "Installing cuddles... 🤗",

    "Downloading forehead kisses... 😘",

    "Configuring first bites of food... 🍟",

    "Installing Coloring Book DLC... 🎨",

    "Removing watermelon seeds... 🍉",

    "Calibrating Oinky Protocol... 🐷",

    "Installing patience... ⏳",

    "Finalizing relationship... 💖"

];

const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const status = document.getElementById("status");

const timer = setInterval(function(){

    progress++;

    bar.style.width = progress + "%";
    percent.innerText = progress + "%";

    if(progress < 12){

        status.innerText = messages[0];

    }else if(progress < 24){

        status.innerText = messages[1];

    }else if(progress < 36){

        status.innerText = messages[2];

    }else if(progress < 48){

        status.innerText = messages[3];

    }else if(progress < 60){

        status.innerText = messages[4];

    }else if(progress < 72){

        status.innerText = messages[5];

    }else if(progress < 84){

        status.innerText = messages[6];

    }else if(progress < 99){

        status.innerText = messages[7];

    }else{

        clearInterval(timer);

        status.innerText = "Installation Complete ❤️";

        setTimeout(function(){

            document.body.innerHTML = `

            <div class="update-container">

            <h1>✔ Installation Complete</h1>

            <p>━━━━━━━━━━━━━━━━━━━━</p>

            <p><b>User:</b> Kaustubh Kailas Raykar</p>

            <p><b>Status:</b> Official Boyfriend™ ❤️</p>

            <p><b>License:</b> Activated Forever</p>

            <p><b>Updates Installed:</b></p>

            <p>
            ✔ Coloring Books<br>
            ✔ First Bites<br>
            ✔ Deseeded Watermelons<br>
            ✔ Random Weird Moments<br>
            ✔ Unlimited Oinky Access
            </p>

            

            <h2>Thank you for choosing OinkyOS™ 💙</h2>

            </div>

            `;

        },1500);

    }

},80);