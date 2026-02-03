import { elements } from "./htmlElements.js";

export const setDisplay = (fn, op, ln) => {
  elements.display.value = `${
    (fn ? fn : "0") + (op ? ` ${op}` : "") + (ln ? ` ${ln}` : "")
  }`;
};

export const setBtnClear = (isEmpty) => {
  elements.resetBtn.innerText = isEmpty ? "C" : "CE";
};

export const setHistoryInput = (fn, sn, type) => {
  const history = `${fn} ${type} ${sn}`;
  elements.historyDisplay.value = history;
};

export const setList = (history) => {
  if (!history.length) {
    elements.historyList.innerHTML = `<p>No hay historial todavia</p>`;
  }
  for (const h of history) {
    elements.historyList.innerHTML = 
    `<div>
    <h2>${h.a} ${h.type} ${h.b}</h2>
    <h3>${h.result}</h3>
    <div>`;
  }
};

export const setError = (error) => {
  elements.display.setCustomValidity(error);
  elements.error.innerText = error;
};
