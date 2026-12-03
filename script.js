function showThanks() {

    // Hidden message দেখাবে
    document.getElementById(
        "thanksMessage"
    ).style.display = "block";


    // অনেকগুলো heart তৈরি করবে
    for (let i = 0; i < 25; i++) {

        let heart =
            document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.zIndex = "20";

        heart.style.pointerEvents =
            "none";

        heart.style.animation =
            "heartUp 5s linear forwards";

        document.body.appendChild(
            heart
        );


        // ৫ সেকেন্ড পরে heart মুছে যাবে
        setTimeout(function () {

            heart.remove();

        }, 5000);
    }
}


/* Floating heart animation */

const style =
    document.createElement("style");

style.innerHTML = `

@keyframes heartUp {

    0% {
        transform:
            translateY(0)
            rotate(0deg);

        opacity: 0;
    }

    15% {
        opacity: 1;
    }

    100% {
        transform:
            translateY(-110vh)
            rotate(360deg);

        opacity: 0;
    }
}

`;

document.head.appendChild(style);