const passwordInput = document.getElementById("password");
const unlockButton = document.getElementById("unlockButton");

const correctPassword = "081929";

unlockButton.addEventListener("click", unlock);

passwordInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        unlock();
    }
});

function unlock() {

    if (passwordInput.value === correctPassword) {

        document.body.style.opacity = "0";

        setTimeout(() => {
            alert("Welcome home, Baba. 🤍");
        }, 700);

    } else {

        passwordInput.animate([
            { transform: "translateX(0px)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(8px)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(0px)" }
        ], {
            duration: 350
        });

        passwordInput.value = "";

        passwordInput.placeholder = "Hmm... that's not our little secret.";
    }

}
