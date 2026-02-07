import {
  setBtnClear,
  setDisplay,
  setError,
  setHistoryInput,
  setHistoryList,
} from "./html.js";
import { setEvents } from "./htmlElements.js";

/*
* Tomar numeros
* si es 0 solo no tomar o sobreescribir
* Si cambias el resultado directamente se sobrescribe
* Escribir en la aplicacion
* Mismas limitaciones que la anterior aplicacion
* Cuando cambias el numero

*/

export class Calculator {
  type = "";
  a = "";
  b = "";
  hasResult = false;
  history = [];

  constructor() {
    const getHistory = () => {
      const storage = localStorage.getItem("history");
      if (storage) {
        this.history = JSON.parse(storage);
        setHistoryList(this.history);
      }
    };

    setEvents(
      this.handleNum,
      this.handleType,
      this.handleResult,
      this.handleRestart,
      this.handleRemoval,
      this.handleInput,
      this.resetHistory,
      this.getFromHistory,
    );
    setHistoryInput(this.a, this.b, this.type);
    setDisplay(this.a, this.b, this.type);
    getHistory();
  }

  setA = (value) => {
    this.a = value;
  };

  setB = (value) => {
    this.b = value;
  };

  setType = (value) => {
    this.type = value;
  };

  setHistoryStorage = () => {
    const storage = JSON.stringify(this.history);
    localStorage.setItem("history", storage);
  };

  checkResult = () => {
    const isOverwritten = !this.type && this.hasResult;

    if (isOverwritten) {
      this.hasResult = false;
      setHistoryInput();
    }
  };

  handleNum = (cell) => {
    setError();
    const value = cell.innerText;
    let number = this.type ? this.b : this.a;

    this.checkResult();

    if ((number == "" || number == "0") && value == "0") return;

    const setNumber = this.type ? this.setB : this.setA;

    number = `${number + value}`;

    setNumber(number);

    const isEmpty = number == "";

    setDisplay(this.a, this.b, this.type);
    setBtnClear(isEmpty);
  };

  handleType = (cell) => {
    setError();
    const type = cell.innerText;
    this.setType(type);
    if (!this.a) this.setA("0");
    setDisplay(this.a, this.b, this.type);
  };

  handleResult = () => {
    if (!this.type) return;

    if (!this.b) this.setB("0");

    const add = (a, b) => {
      return Number(a) + Number(b);
    };

    const sub = (a, b) => {
      a = Number(a);
      b = Number(b);
      if (a < b) throw new Error("No se puede restar numeros menores");
      return a - b;
    };

    const mul = (a, b) => {
      return Number(a) * Number(b);
    };

    const div = (a, b) => {
      if (b == 0) throw new Error("No se puede dividir por 0");

      const res = a / b;

      if (Math.floor(res) !== res)
        throw new Error("El resultado no es aceptable");

      return res;
    };

    try {
      setError();
      const result =
        this.type == "+"
          ? add(this.a, this.b)
          : this.type == "-"
            ? sub(this.a, this.b)
            : this.type == "x"
              ? mul(this.a, this.b)
              : div(this.a, this.b);

      const pastType = {
        a: this.a,
        b: this.b,
        type: this.type,
      };

      this.addHistory(this.a, this.b, this.type, result);

      this.setA(String(result));
      this.setType("");
      this.setB("");
      this.hasResult = true;

      setHistoryInput(pastType.a, pastType.b, pastType.type);
      setDisplay(this.a, this.b, this.type);
    } catch (error) {
      setError(error);
    }
  };

  getFromHistory = (element) => {
    this.setA(element.dataset.result);
    this.setType("");
    this.setB("");
    this.hasResult = true;
    setHistoryInput(element.dataset.a, element.dataset.b, element.dataset.type);
    setDisplay(this.a, this.b, this.type);
  };

  addHistory = (a, b, type, result) => {
    const h = { a, b, type, result };
    this.history.push(h);
    setHistoryList(this.history);
    this.setHistoryStorage();
  };

  resetHistory = () => {
    this.history.length = 0;
    setHistoryList(this.history);
    this.setHistoryStorage();
  };

  handleRestart = (cell) => {
    setError();
    const content = cell.innerText;
    if (!content.includes("E")) {
      this.setB("");
      this.setType("");
      this.hasResult = false;
      setHistoryInput();
    }
    const setRestart = this.type ? this.setB : this.setA;
    setRestart("");
    setBtnClear(true);
    setDisplay(this.a, this.b, this.type);
  };

  handleRemoval = () => {
    let number = this.type ? this.b : this.a;
    const setNumber = this.type ? this.setB : this.setA;

    if (!number) return;

    this.checkResult();

    number = `${number.slice(0, -1)}`;

    setNumber(number);

    const isEmpty = number == "";

    setDisplay(this.a, this.b, this.type);
    setBtnClear(isEmpty);
  };

  handleInput = (e) => {
    setError();
    let input = e.target.value;
    input = input.replace(/[^xX0-9+÷-]/g, "");
    const types = ["+", "-", "x", "÷"];
    this.setType("");

    for (const t of types) {
      if (input.includes(t)) this.setType(t);
    }

    let text = input.split(this.type);
    text = text.map((v) => {
      return v.replace(/^0+/, "");
    });

    const aSplit = this.type ? text[0].trim() : input.trim();

    if (this.a != aSplit) {
      this.hasResult = false;
      setHistoryInput();
    }

    this.setA(aSplit);
    this.type && text[1] ? this.setB(text[1].trim()) : this.setB("");

    setDisplay(this.a, this.b, this.type);
  };
}
