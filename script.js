let workTime = [0, 25, 0];
let shortBreak = [0, 5, 0];
let longBreak = [0, 15, 0];
let counter;
let isStart = false;
let isPause = false;
let tasks = [];
const getAlarm = document.querySelector("#alarm");
const backGround = document.querySelector("body");
const Spans = document.querySelectorAll(".counter");
const btnStart = document.querySelector("#start");
const btnReset = document.querySelector("#reset");
const btnDoro = document.querySelector("#Pomodoro");
const btnShort = document.querySelector("#Short");
const btnLong = document.querySelector("#Long");
const modalElement = document.querySelector("#addModal");
const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
const taskSpace = document.querySelector("#showTask");
const taskName = document.querySelector("#taskName");
const amout = document.querySelector("#amout");
const btnSave = document.querySelector("#btnSave");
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
function saveTask() {
    if (String(taskName.value).trim() === "") {
        taskName.classList.add("is-invalid");
    } else if (String(amout.value).slice(0, 1) === "0" || String(amout.value).trim() === "") {
        amout.classList.add("is-invalid");
    } else {
        taskName.classList.remove("is-invalid");
        amout.classList.remove("is-invalid");
        tasks.push({
            name: taskName.value,
            complete: 0,
            total: Number(amout.value),
        });
        modal.hide();
        taskName.value = "";
        amout.value = "0"
        taskRenderer();

    }
}
function deleteTask(index) {
    tasks.splice(index, 1);
    taskRenderer();
}
function taskRenderer() {
    taskSpace.replaceChildren();
    tasks.forEach((item, index) => {
        const cardheader = document.createElement("div");
        const btnDelete = document.createElement("Button");
        const taskCard = document.createElement("div");
        const cardBody = document.createElement("div");
        const labName = document.createElement("h3");
        const labAmount = document.createElement("div");
        const spanAmt = document.createElement("span");
        cardheader.classList.add("card-header", "d-flex", "justify-content-end");
        btnDelete.classList.add("btn-close");
        taskCard.classList.add("card", "my-3");
        cardBody.classList.add("card-body", "d-flex", "justify-content-between");
        labAmount.classList.add("badge", "text-warning", "fs-4");
        labName.classList.add("fw-bold");
        if (index == 0) {
            cardheader.classList.add("card-bg-color");
        }
        labName.textContent = item.name;
        spanAmt.textContent = item.complete;
        taskCard.append(cardheader, cardBody);
        cardheader.append(btnDelete);
        cardBody.append(labName, labAmount);
        labAmount.append(spanAmt, `/${item.total}`);
        taskSpace.append(taskCard);
        btnDelete.addEventListener("click", () => { deleteTask(index) });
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
    backGround.classList.remove("animation");
    getAlarm.pause();
    if (isStart == true || isPause == true) {
        isStart = false;
        isPause = false;
        btnStart.textContent = "Start";
        btnStart.removeEventListener("click", BeforeCountdown);
        btnStart.removeEventListener("click", Pause);
        btnStart.addEventListener("click", BeforeCountdown);
        clearInterval(counter);
    }
    if (btnDoro.classList.contains("active")) {
        timeRenderer(workTime[0], workTime[1], workTime[2]);
    } else if (btnShort.classList.contains("active")) {
        timeRenderer(shortBreak[0], shortBreak[1], shortBreak[2]);
    } else {
        timeRenderer(longBreak[0], longBreak[1], longBreak[2]);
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
    if (tasks.length != 0) {
        if (btnDoro.classList.contains("active")) {
            tasks[0].complete++;
            if (tasks[0].complete != tasks[0].total) {
                btnDoro.classList.remove("active");
                btnShort.classList.add("active");
                btnLong.classList.remove("active");
                loadCurrentTime();
            } else {
                btnDoro.classList.remove("active");
                btnShort.classList.remove("active");
                btnLong.classList.add("active");
                tasks.shift();
                loadCurrentTime();
            }
            taskRenderer();
        } else {
            btnDoro.classList.add("active");
            btnShort.classList.remove("active");
            btnLong.classList.remove("active");
            loadCurrentTime();
        }
    } else {
        if (btnDoro.classList.contains("active")) {
            btnDoro.classList.remove("active");
            btnShort.classList.add("active");
            btnLong.classList.remove("active");
            loadCurrentTime();
        } else {
            btnDoro.classList.add("active");
            btnShort.classList.remove("active");
            btnLong.classList.remove("active");
            loadCurrentTime();
        }
    }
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
        timeRenderer(workTime[0], workTime[1], workTime[2]);
    } else if (btnShort.classList.contains("active")) {
        timeRenderer(shortBreak[0], shortBreak[1], shortBreak[2]);
    } else {
        timeRenderer(longBreak[0], longBreak[1], longBreak[2]);
    }
}
function timeRenderer(hr, min, sec) {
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
    getAlarm.pause();
    backGround.classList.add("animation");
    if (save && !isPause) {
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
    backGround.classList.remove("animation");
    clearInterval(counter);
    isStart = false;
    isPause = true;
    btnStart.removeEventListener("click", Pause);
    btnStart.addEventListener("click", BeforeCountdown);
    btnStart.textContent = "Start";
}
function Countdown(startTime, counter) {
    if ((startTime[0] <= 0) && (startTime[1] <= 0) && (startTime[2] == 0)) {
        backGround.classList.remove("animation");
        clearInterval(counter);
        btnStart.textContent = "Start"
        isStart = false;
        isPause = false;
        btnStart.removeEventListener("click", BeforeCountdown);
        btnStart.removeEventListener("click", Pause);
        btnStart.addEventListener("click", BeforeCountdown);
        getAlarm.play();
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
    timeRenderer(startTime[0], startTime[1], startTime[2]);
}
function main() {
    timeRenderer(workTime[0], workTime[1], workTime[2]);
    InputTime();
    selectOption();
    btnStart.addEventListener("click", BeforeCountdown);
    btnReset.addEventListener("click", Reset);
    btnSave.addEventListener("click", saveTask);
    amout.addEventListener("keyup", (e) => {
        if (e.key == "e" || e.key === "E") {
            e.target.value = "";
        }
    });
}
main();