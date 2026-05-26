function showMessage(){

    const msg = document.getElementById("message");

    msg.style.display = "block";

    // Confetti effect
    for(let i=0;i<40;i++){

        let confetti = document.createElement("div");

        confetti.style.position = "absolute";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.background = `hsl(${Math.random()*360},100%,50%)`;
        confetti.style.left = Math.random()*window.innerWidth + "px";
        confetti.style.top = "-10px";
        confetti.style.borderRadius = "50%";
        confetti.style.zIndex = "999";

        document.body.appendChild(confetti);

        let fall = confetti.animate([
            { transform: "translateY(0px)" },
            { transform: `translateY(${window.innerHeight}px)` }
        ],{
            duration: 3000 + Math.random()*2000
        });

        fall.onfinish = () => confetti.remove();
    }
}