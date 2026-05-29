let workTime;
let shortBreak;
let longBreak;
let isStart = false;
const Spans = document.querySelectorAll(".counter");
const btnStart = document.querySelector("#start");
const btnDoro = document.querySelector("#Pomodoro");
const btnShort = document.querySelector("#Short");
const btnLong = document.querySelector("#Long");
function InputTime(){
    Spans.forEach((item)=>{
        item.addEventListener("click",()=>{
            let intText = document.createElement("input");
            intText.classList.add("form-control");
            intText.classList.add("int-style");
            intText.classList.add("fw-bold");
            intText.type = "number"
            intText.min = 0
            item.replaceWith(intText);
            preventTextError(intText);
            intText.focus();
            intText.addEventListener("blur",()=>{
                if(String(intText.value).length <= 1){
                    item.textContent = String(intText.value).padStart(2,"0");

                }else if(intText.value){
                    item.textContent = intText.value
                }
                intText.replaceWith(item);
            });
        });
    });
}
function preventTextError(intText){
    intText.addEventListener("input",()=>{
        if(String(intText.value).length > 2){
            intText.value = String(intText.value).slice(0,2);
        }
    });
}
function selectOption(){
    btnDoro.addEventListener("click",()=>{
        btnDoro.classList.add("active");
        btnShort.classList.remove("active")
        btnLong.classList.remove("active")
    });
    btnShort.addEventListener("click",()=>{
        btnShort.classList.add("active");
        btnDoro.classList.remove("active");
        btnLong.classList.remove("active");
    });
    btnLong.addEventListener("click",()=>{
        btnLong.classList.add("active");
        btnDoro.classList.remove("active");
        btnShort.classList.remove("active");
    });
    if(btnDoro.classList.contains("active")){

    }
}
function CorrectInput(){
    let correcter = [];
    correcter.push(Number(Spans[0].textContent));
    correcter.push(Number(Spans[1].textContent));
    correcter.push(Number(Spans[2].textContent));
    return correcter;
}
function BeforeCountdown(){
    isStart = true;
    let startTime = [...CorrectInput()];
    let counter = setInterval(()=>{Countdown(startTime,counter)},1000);
}
function Countdown(startTime,counter){
    if((startTime[0]==0)&&(startTime[1]==0)&&(startTime[2]==1)){
        startTime[2] -=1
        clearInterval(counter);
    }else if((startTime[1]==0)&&(startTime[2]==0)){
        startTime[0] -=1;
        startTime[1] =59;
        startTime[2] =59;
    }else if(startTime[2]==0){
        startTime[1] -=1
        startTime[2] =59;
    }else{
        startTime[2] -=1
    }
    Spans[0].textContent = String(startTime[0]).padStart(2,"0")
    Spans[1].textContent = String(startTime[1]).padStart(2,"0")
    Spans[2].textContent = String(startTime[2]).padStart(2,"0")
}
function main(){
    InputTime();
    selectOption();
    btnStart.addEventListener("click",BeforeCountdown);
}
main();