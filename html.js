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
    return;
  }

  elements.historyList.innerHTML = '';

  for (let i = history.length - 1; i >= 0; i--) {
    elements.historyList.append(createHistoryElement(history[i], i));
  }
};

const createHistoryElement = (data, index = 0) => {
  const div = document.createElement("div");
  const operation = document.createElement("h2");
  const result = document.createElement("h3");

  div.dataset.index = index;

  operation.innerText = `${data.a} ${data.type} ${data.b}`;

  result.innerText = data.result;

  div.append(operation, result);
  return div;
}

export const setError = (error) => {
  elements.display.setCustomValidity(error);
  elements.error.innerText = error;
};
