import { useState } from "react";
import styles from "./Calculator.module.css";

export default function Calculator() {
  const [display, setDisplay] = useState("");

  // add a digit or an operator to the end of the display
  function press(value) {
    if (display === "Error") {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  }

  // reset the display
  function clear() {
    setDisplay("");
  }

  // evaluate the expression and show the result
  function calculate() {
    try {
      setDisplay(String(eval(display)));
    } catch (err) {
      setDisplay("Error");
    }
  }

  return (
    <div className={styles.calculator}>
      <input id="display" className={styles.display} type="text" value={display} readOnly />

      <div className={styles.buttons}>
        <button id="btn-7" className={styles.button} onClick={() => press("7")}>7</button>
        <button id="btn-8" className={styles.button} onClick={() => press("8")}>8</button>
        <button id="btn-9" className={styles.button} onClick={() => press("9")}>9</button>
        <button id="btn-divide" className={`${styles.button} ${styles.operator}`} onClick={() => press("/")}>/</button>

        <button id="btn-4" className={styles.button} onClick={() => press("4")}>4</button>
        <button id="btn-5" className={styles.button} onClick={() => press("5")}>5</button>
        <button id="btn-6" className={styles.button} onClick={() => press("6")}>6</button>
        <button id="btn-multiply" className={`${styles.button} ${styles.operator}`} onClick={() => press("*")}>*</button>

        <button id="btn-1" className={styles.button} onClick={() => press("1")}>1</button>
        <button id="btn-2" className={styles.button} onClick={() => press("2")}>2</button>
        <button id="btn-3" className={styles.button} onClick={() => press("3")}>3</button>
        <button id="btn-subtract" className={`${styles.button} ${styles.operator}`} onClick={() => press("-")}>-</button>

        <button id="btn-clear" className={`${styles.button} ${styles.clear}`} onClick={clear}>C</button>
        <button id="btn-0" className={styles.button} onClick={() => press("0")}>0</button>
        <button id="btn-equals" className={`${styles.button} ${styles.equals}`} onClick={calculate}>=</button>
        <button id="btn-add" className={`${styles.button} ${styles.operator}`} onClick={() => press("+")}>+</button>

        <button id="btn-e" className={`${styles.button} ${styles.wide}`} onClick={() => press("E")}>E</button>
      </div>
    </div>
  );
}