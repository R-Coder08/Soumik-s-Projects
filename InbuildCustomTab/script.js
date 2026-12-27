let TM = document.querySelector(".themain");
let btnX = document.querySelector(".btnX");
let btnPM = document.querySelector(".btnPM");
let p = document.querySelector("p");
let h6 = document.querySelector("h6");
let status = false;

btnX.addEventListener("click", ()=>{
        if (status === false) {
            TM.style.visibility = "hidden";
            status = true;
        } else {
            TM.style.visibility = "visible";
            status = false;
        }
});

btnPM.addEventListener("click", ()=>{
    h6.innerText = `You pressed the button.`;
});