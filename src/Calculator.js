import { useState } from "react";
import { evaluate } from "mathjs";
import "./calcul.css";
export function Calculator() {
  let [result, setResult] = useState("");
  let [poin, setPoin] = useState(false);
  let operator = ["+", "-", "/", "×"];
  const clickhandler = (e) => {
    let input = e.target.innerText;
    if (input === ".") {
      if (poin === true) return;
      else {
        setResult(result + ".");
        setPoin(true);
      }
    }
    if (operator.includes(input)) setPoin(false);

    setResult(result + input);
    if (input === "AC") {
      setPoin(false);
      setResult("");
      return;
    }
    if (input === "ϴ") {
      setResult(result.slice(0, -1));
    }
    if (input === "+/-") {
      if (result.charAt(0) === "-") setResult(result.slice(1));
      else setResult("-" + result);
    }
    if (input === "%") {
      setResult(result / 100);
    }

    if (input === "=") {
      if (Number.isInteger(Number(result))) setPoin(false);
      if (result.includes("×")) {
        const expression = result.replaceAll("×", "*");
      }

      try {
        setResult(Number(evaluate(result).toFixed(3)));
      } catch {
        setResult("");
      }
      return;
    }
  };
  return (
    <>
      <div className="start">
        <div className="calculator">
          <div id="display" className="display" disabled>
            {result}
          </div>

          <div className="buttons">
            {/* <!-- Top row --> */}
            <button onClick={clickhandler} id="ac">
              AC
            </button>
            <button onClick={clickhandler}>ϴ</button>
            <button onClick={clickhandler} id="plus-minus">
              +/-
            </button>
            <button onClick={clickhandler} className="operator">
              %
            </button>

            {/* <!-- Number buttons and operators --> */}
            <button onClick={clickhandler} id="seven">
              7
            </button>
            <button onClick={clickhandler} id="eight">
              8
            </button>
            <button onClick={clickhandler} id="nine">
              9
            </button>

            <button onClick={clickhandler} className="operator">
              /
            </button>

            <button onClick={clickhandler} id="four">
              4
            </button>
            <button onClick={clickhandler} id="five">
              5
            </button>
            <button onClick={clickhandler} id="six">
              6
            </button>
            <button onClick={clickhandler} className="operator">
              ×
            </button>

            <button onClick={clickhandler} id="one">
              1
            </button>
            <button onClick={clickhandler} id="two">
              2
            </button>
            <button onClick={clickhandler} id="three">
              3
            </button>
            <button onClick={clickhandler} className="operator">
              -
            </button>

            {/* <!-- Bottom row --> */}
            <button onClick={clickhandler} className="zero" id="zero">
              0
            </button>
            <button onClick={clickhandler} id="point">
              .
            </button>
            <button onClick={clickhandler} className="equal" id="equals">
              =
            </button>
            <button onClick={clickhandler} className="operator">
              +
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
