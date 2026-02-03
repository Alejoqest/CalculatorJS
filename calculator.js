import {
  setBtnClear,
  setDisplay,
  setError,
  setHistoryInput,
  setList,
} from "./html.js";
import { elements, setEvents } from "./htmlElements.js";

export const runCalculator = () => {
  let type = "";
  let fn = "";
  let sn = "";
  const history = [];

  const setFn = (value) => {
    fn = value;
    setBtnClear(fn == "" ? true : false);
  };

  const setSn = (value) => {
    sn = value;
    setBtnClear(sn == "" ? true : false);
  };

  const setType = (value) => {
    type = value;
    setBtnClear(type == "" ? true : false);
  };

  const handleNum = (cell) => {
    setError("");
    const value = cell.innerText;
    let number = type ? sn : fn;
    const addNum = type ? setSn : setFn;
    number = `${number + value}`;
    if (value == "0" && !type && (number == "0" || number == "")) return;
    addNum(number);
    setDisplay(fn, type, sn);
  };

  const handleType = (cell) => {
    setError("");
    const value = cell.innerText;
    setType(value);
    setDisplay(fn, type, sn);
  };

  const handleResult = () => {
    if (!type || !sn) return;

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
      setError("");
      const result =
        type == "+"
          ? add(fn, sn)
          : type == "-"
            ? sub(fn, sn)
            : type == "x"
              ? mul(fn, sn)
              : div(fn, sn);

      const pastType = {
        a: fn,
        b: sn,
        type: type,
      };

      addHistory(fn, sn, type, result);

      fn = result;
      type = "";
      sn = "";

      setHistoryInput(pastType.a, pastType.b, pastType.type);
      setDisplay(fn, type, sn);
    } catch (error) {
      setError(error);
    }
  };

  const takefromHistory = (element) => {
    fn = element.dataset.result;
    type = "";
    sn = "";
    setHistoryInput(element.dataset.a, element.dataset.b, element.dataset.type);
    setDisplay(fn, type, sn);
  };

  const addHistory = (a, b, type, result) => {
    const h = { a, b, type, result };
    history.push(h);
    setList(history);
  };

  const resetHistory = () => {
    history.length = 0;
    setList(history);
  };

  const handleRestart = (cell) => {
    const content = cell.innerText;
    if (!content.includes("E")) {
      fn = "";
      type = "";
      sn = "";
    }
    const restartValue = type && !sn ? setType : type ? setSn : setFn;
    restartValue("");
    setError("");
    setDisplay(fn, type, sn);
  };

  const handleRemoval = () => {
    if (type && sn == "") {
      type = "";
      setDisplay(fn, type, sn);
      return;
    }
    let value = type ? sn : fn;
    let removeNum = type ? setSn : setFn;
    value = `${value}`.slice(0, -1);
    removeNum(value);
    setDisplay(fn, type, sn);
  };

  const handleInput = (e) => {
    setError("");
    let input = e.target.value;
    input = input.replace(/[^xX0-9+÷-]/g, "");
    const types = ["+", "-", "x", "÷"];
    for (const t of types) {
      if (input.includes(t)) {
        const content = input.split(t);
        setFn(content[0].trim());
        setSn(content[1].trim() || "");
        setType(t);
        setDisplay(fn, type, sn);
        return;
      }
    }

    setSn("");
    setType("");
    setFn(input.trim());
    setDisplay(fn, type, sn);
  };

  const runApp = () => {
    setEvents(
      handleNum,
      handleType,
      handleResult,
      handleRestart,
      handleRemoval,
      handleInput,
      resetHistory,
      takefromHistory,
    );
    setHistoryInput(fn, sn, type);
    setDisplay(fn, type, sn);
  };

  runApp();
};
