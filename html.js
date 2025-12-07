import { elements } from "./htmlElements.js";

export const setDisplay = (fn, op, ln) => {
  elements.display.value = `${
      (fn ? fn : "0") + (op ? ` ${op}` : "") + (ln ? ` ${ln}` : "")
    }`;
}

export const setBtnClear = (isEmpty) => {
  elements.resetBtn.innerText = isEmpty ? "C" : "CE";
};

export const setHistoryInput = (value) => {
  const display = document.querySelector("input#history");
  display.value = value;
}

export const setError = (error) => {
  elements.display.setCustomValidity(error);
  elements.error.innerText = error;
}