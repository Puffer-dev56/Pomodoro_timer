let workTime = [0, 25, 0];
let shortBreak = [0, 5, 0];
let longBreak = [0, 15, 0];
let counter;
let isStart = false;
let isPause = false;
const Spans = document.querySelectorAll(".counter");
const btnStart = document.querySelector("#start");
const btnReset = document.querySelector("#reset");
const btnDoro = document.querySelector("#Pomodoro");
const btnShort = document.querySelector("#Short");
const btnLong = document.querySelector("#Long");
function InputTime() {
    Spans.forEach((item) => {
        item.addEventListener("click", () => {
            if ((isStart == false) && (isPause == false)) {
                let intText = document.createElement("input");
                intText.classList.add("form-control");
                intText.classList.add("int-style");
                intText.classList.add("fw-bold");
                intText.type = "number"
                intText.min = 0
                item.replaceWith(intText);
                preventTextError(intText);
                intText.focus();
                intText.addEventListener("blur", () => {
                    if (String(intText.value).length <= 1) {
                        item.textContent = String(intText.value).padStart(2, "0");
                    } else if (intText.value) {
                        item.textContent = intText.value
                    }
                    intText.replaceWith(item);
                });
            }
        });
    });
}
function preventTextError(intText) {
    intText.addEventListener("keyup", (e) => {
        if (String(intText.value).length > 2) {
            intText.value = String(intText.value).slice(0, 2);
        } else if (e.key === "e" || e.key === "E") {
            intText.value = ""
        }
    });
}
function Reset() {
    if (isStart == true || isPause == true) {
        isStart = false;
        isPause = false;
        btnStart.textContent = "Start";
        clearInterval(counter);
    }
    if (btnDoro.classList.contains("active")) {
        Renderer(workTime[0], workTime[1], workTime[2]);
    } else if (btnShort.classList.contains("active")) {
        Renderer(shortBreak[0], shortBreak[1], shortBreak[2]);
    } else {
        Renderer(longBreak[0], longBreak[1], longBreak[2]);
    }
}
function selectOption() {
    btnDoro.addEventListener("click", () => {
        if ((isStart == false) && (isPause == false)) {
            saveCurrentTime();
            btnDoro.classList.add("active");
            btnShort.classList.remove("active")
            btnLong.classList.remove("active")
            loadCurrentTime();
        }
    });
    btnShort.addEventListener("click", () => {
        if ((isStart == false) && (isPause == false)) {
            saveCurrentTime();
            btnShort.classList.add("active");
            btnDoro.classList.remove("active");
            btnLong.classList.remove("active");
            loadCurrentTime();
        }
    });
    btnLong.addEventListener("click", () => {
        if ((isStart == false) && (isPause == false)) {
            saveCurrentTime();
            btnLong.classList.add("active");
            btnDoro.classList.remove("active");
            btnShort.classList.remove("active");
            loadCurrentTime();
        }
    });
}
function ChangeState() {
    if (btnDoro.classList.contains("active")) {

        btnDoro.classList.remove("active");
        btnShort.classList.add("active");
        btnLong.classList.remove("active");

    } else if (btnShort.classList.contains("active")) {

        btnDoro.classList.remove("active");
        btnShort.classList.remove("active");
        btnLong.classList.add("active");

    } else {

        btnDoro.classList.add("active");
        btnShort.classList.remove("active");
        btnLong.classList.remove("active");

    }
    loadCurrentTime();
    BeforeCountdown(false);

}
function saveCurrentTime() {
    if (btnDoro.classList.contains("active")) {
        workTime = CorrectInput();
    } else if (btnShort.classList.contains("active")) {
        shortBreak = CorrectInput();
    } else {
        longBreak = CorrectInput();
    }
}
function loadCurrentTime() {
    if (btnDoro.classList.contains("active")) {
        Renderer(workTime[0], workTime[1], workTime[2]);
    } else if (btnShort.classList.contains("active")) {
        Renderer(shortBreak[0], shortBreak[1], shortBreak[2]);
    } else {
        Renderer(longBreak[0], longBreak[1], longBreak[2]);
    }
}
function Renderer(hr, min, sec) {
    Spans[0].textContent = String(hr).padStart(2, "0")
    Spans[1].textContent = String(min).padStart(2, "0")
    Spans[2].textContent = String(sec).padStart(2, "0")
}
function CorrectInput() {
    let correcter = [];
    correcter.push(Number(Spans[0].textContent));
    correcter.push(Number(Spans[1].textContent));
    correcter.push(Number(Spans[2].textContent));
    return correcter;
}
function BeforeCountdown(save = true) {
    if (save) {
        saveCurrentTime();
    }
    if (isStart == false) {
        let startTime = CorrectInput();
        counter = setInterval(() => { Countdown(startTime, counter) }, 1000);
        btnStart.textContent = "Pause"
        btnStart.removeEventListener("click", BeforeCountdown);
        btnStart.addEventListener("click", Pause);
        isStart = true;
        isPause = false;
    }
} function Pause() {
    clearInterval(counter);
    isStart = false;
    isPause = true;
    btnStart.removeEventListener("click", Pause);
    btnStart.addEventListener("click", BeforeCountdown);
    btnStart.textContent = "Start";
}
function Countdown(startTime, counter) {
    if ((startTime[0] <= 0) && (startTime[1] <= 0) && (startTime[2] == 0)) {
        clearInterval(counter);
        btnStart.textContent = "Start"
        isStart = false;
        isPause = false;
        ChangeState();
        return;

    } else if ((startTime[1] == 0) && (startTime[2] == 0)) {
        startTime[0] -= 1;
        startTime[1] = 59;
        startTime[2] = 59;
    } else if (startTime[2] == 0) {
        startTime[1] -= 1
        startTime[2] = 59;
    } else {
        startTime[2] -= 1
    }
    Renderer(startTime[0], startTime[1], startTime[2]);
}
function main() {
    Renderer(workTime[0], workTime[1], workTime[2]);
    InputTime();
    selectOption();
    btnStart.addEventListener("click", BeforeCountdown);
    btnReset.addEventListener("click", Reset);
}
main();