import { btns } from "./btn.js";

/*export const createCalc = (funNum, funType, funRes, funDel, funEra, funIn) => {
  const calc = document.createElement("div");
  const displaySpace = document.createElement("div");
  const btnspace = document.createElement("div");
  const display = setInput("display", false);
  const historyDisplay = setInput("history", true);
  const br = document.createElement("br");

  calc.classList.add("body");
  displaySpace.classList.add("display-area");
  btnspace.classList.add("btn-area");
  display.addEventListener("change", funIn);

  displaySpace.appendChild(historyDisplay);
  displaySpace.appendChild(br);
  displaySpace.appendChild(display);

  calc.appendChild(displaySpace);
  calc.appendChild(btnspace);

  for (const btn of btns) {
    const fun =
      btn.class[0] == "num"
        ? funNum
        : btn.class[0] == "calc"
        ? funType
        : btn.class[0] == "result"
        ? funRes
        : btn.class[0] == "reset"
        ? funDel
        : funEra;
    const b = setButton(btn.content, fun, btn.class);
    btnspace.appendChild(b);
  }

  document.body.appendChild(calc);
};*/

/*const setButton = (content, fun, classes) => {
  const btn = document.createElement("button");
  btn.innerText = content;
  btn.classList.add(...classes);
  btn.addEventListener("click", fun);
  return btn;
};

const setInput = (idName, disabled) => {
  const input = document.createElement("input");
  input.id = idName;
  input.disabled = disabled;
  return input;
};*/

export const getDisplay = () => {
  return document.querySelector("input#display");
};

export const setBtnClear = (isEmpty) => {
  const btn = document.querySelector(".reset");
  btn.innerText = isEmpty ? "C" : "CE";
};

export const setHistoryInput = (value) => {
  const display = document.querySelector("input#history");
  display.value = value;
}