let preview = document.querySelector(".preview");
let click = document.querySelectorAll("p");

let clicks = Array.from(click);

clicks.forEach(btn => {
    btn.addEventListener("click", ()=>{
        if (btn === clicks[0]) {
            preview.src = "https://r-coder08.github.io/Soumik-s-Projects/InbuildCustomTab/";
        }
    });
});
