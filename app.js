const increment=document.querySelector(".increment");
const decrement=document.querySelector(".decrement");
const reset=document.querySelector(".reset");

const countDisplay=document.querySelector(".count");

let count=0;

function updateDisplay(){
    countDisplay.textContent=count;
}

increment.addEventListener("click",()=>{
    count++;
    updateDisplay();
})

decrement.addEventListener("click",()=>{
    count--;
    updateDisplay();
})

reset.addEventListener("click",()=>{
    count=0;
    updateDisplay();
})