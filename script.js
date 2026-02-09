function showSpecialMessage() {
    const surpriseMessage = document.getElementById("surpriseMessage");
    const heartsContainer = document.querySelector(".flying-hearts");

    const text =
        "You are the most gorgeous human being I know! 💖 Miss youhhh a lott badarr! 🌟";

    // Show & reset message
    surpriseMessage.style.display = "block";
    surpriseMessage.textContent = "";
    surpriseMessage.style.animation = "none";
    void surpriseMessage.offsetWidth;
    surpriseMessage.style.animation = "surprisePop 1s ease forwards";

    // Typewriter effect
    let index = 0;
    const typing = setInterval(() => {
        if (index < text.length) {
            surpriseMessage.textContent += text.charAt(index);
            index++;
        } else {
            clearInterval(typing);
        }
    }, 40);

    // Create flying hearts
    for (let i = 0; i < 20; i++) {
        createHeart(heartsContainer);
    }
}

// Create one heart
function createHeart(container) {
    const heart = document.createElement("div");
    heart.classList.add("flying-heart");
    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.transform = `rotate(${Math.random() * 360}deg)`;


    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}
