import { elements } from "./htmlElements.js";

export const setDisplay = (a, b, type) => {
  elements.display.value = `${
    (a ? a : "0") + (type ? ` ${type}` : "") + (b && type && a ? ` ${b}` : (!b && type && a)? ` 0`: "")
  }`;
};

export const setBtnClear = (isEmpty) => {
  elements.resetBtn.innerText = isEmpty ? "C" : "CE";
};

export const setHistoryInput = (a = "", b = "", type = "") => {
  const history = `${a} ${type} ${b} ${(a && b) ? '=' : ''}`;
  elements.historyDisplay.value = history;
};


export const setHistoryList = (history) => {
  elements.historyList.innerHTML = '';
  
  if (!history.length) {
    const emptyWarn = document.createElement("p");
    emptyWarn.innerText = 'No hay historial todavía.';
    elements.historyList.append(emptyWarn);
    return;
  }


  for (let i = history.length - 1; i >= 0; i--) {
    elements.historyList.append(createHistoryElement(history[i], i));
  }
};

const createHistoryElement = (data, index = 0) => {
  const div = document.createElement("div");
  const operation = document.createElement("h3");
  const result = document.createElement("h2");

  div.dataset.index = index;
  div.dataset.a = data.a;
  div.dataset.b = data.b;
  div.dataset.type = data.type;
  div.dataset.result = data.result;

  div.classList.add("history-item")

  operation.innerText = `${data.a} ${data.type} ${data.b} =`;

  result.innerText = data.result;

  div.append(operation, result);
  return div;
}

export const setError = (error = "") => {
  elements.display.setCustomValidity(error);
  elements.error.innerText = error;
};
