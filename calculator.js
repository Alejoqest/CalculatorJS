import { getDisplay, setBtnClear, setHistoryInput } from "./html.js";
import { setEvents } from "./htmlElements.js";

export const runCalculator = () => {
  let history = "";
  let type = "";
  let fn = "";
  let sn = "";

  const setDisplay = () => {
    const display = getDisplay();
    display.value = `${
      (fn ? fn : "0") + (type ? ` ${type}` : "") + (sn ? ` ${sn}` : "")
    }`;
  };

  const setHistory = (a, b, type) => {
    history = `${a} ${type} ${b}`;
    setHistoryInput(history);
  };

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
    const value = cell.innerText;
    let number = type ? sn : fn;
    const addNum = type ? setSn : setFn;
    number = `${number + value}`;
    if (value == "0" && (number == "0" || number == "")) return;
    addNum(number);
    setDisplay();
  };

  const handleType = (cell) => {
    const value = cell.innerText;
    setType(value);
    setDisplay();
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
      return a / b;
    };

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

    fn = result;
    type = "";
    sn = "";

    setHistory(pastType.a, pastType.b, pastType.type);
    setDisplay();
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
    setDisplay();
  };

  const handleRemoval = () => {
    if (type && sn == "") {
      type = "";
      setDisplay();
      return;
    }
    let value = type ? sn : fn;
    let removeNum = type ? setSn : setFn;
    value = `${value}`.slice(0, -1);
    removeNum(value);
    setDisplay();
  };

  const handleInput = (e) => {
    let input = e.target.value;
    input = input.replace(/[^xX0-9+÷-]/g, "");
    const types = ["+", "-", "x", "÷"];
    for (const t of types) {
      if (input.includes(t)) {
        const content = input.split(t);
        fn = content[0].trim();
        sn = content[1].trim() || "";
        type = t;
        setDisplay();
        return;
      }
    }

    setFn(input.trim());
    setType("");
    setSn("");
    setDisplay();
  };

 const runApp = () => {
    setEvents(handleNum,
      handleType,
      handleResult,
      handleRestart,
      handleRemoval,
      handleInput
    )
    setDisplay();
  };

  runApp()
};
