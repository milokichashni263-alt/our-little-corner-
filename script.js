const passwordInput = document.getElementById("password");
const unlockButton = document.getElementById("unlockButton");
const welcomeScreen = document.getElementById("welcomeScreen");

const correctPassword = "081929";

unlockButton.addEventListener("click", unlock);

passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        unlock();
    }
});

function unlock() {

    if (passwordInput.value === correctPassword) {

        document.querySelector(".container").style.opacity = "0";

        setTimeout(() => {

            welcomeScreen.classList.add("show");

        }, 600);

    }

    else {

        passwordInput.animate([
            { transform: "translateX(0px)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(8px)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(8px)" },
            { transform: "translateX(0px)" }
        ], {
            duration: 350
        });

        passwordInput.value = "";
        passwordInput.placeholder = "Hmm... that's not our little secret.";

    }

}
