const num1 = Math.ceil(Math.random() *10);
const num2 =  Math.ceil(Math.random() *10);
const queE1 = document.getElementById("questions");

const  inputE1 = document.getElementById("input")


let score = JSON.parse(localStorage.getItem("score"));

const scoreE1 = document.getElementById("score")

if(!score){
    score =0;
}
scoreE1.innerText = "score:" + score

queE1.innerText = 'what is ' + num1 + ' multiply ' + num2

const formE1 = document.getElementById("form");
const correctanswer = num1 * num2;


formE1.addEventListener("submit", ()=>{
    const useranswer = +inputE1.value
    if(useranswer == correctanswer){
        score++
        updatelocalstorage()

    }
    else{
        score--
        updatelocalstorage()
    }

})
function updatelocalstorage(){
    localStorage.setItem("score", JSON.stringify(score))
}
