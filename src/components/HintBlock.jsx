export default function HintBlock({ hint, solution, showSolution = false }) {
  return (
    <>
      <details className="hint-block">
        <summary>Подсказка</summary>
        <p>{hint || "Подсказки нет"}</p>
      </details>

      {showSolution && solution && (
        <details className="solution" open>
          <summary>Краткий разбор</summary>
          <p>{solution}</p>
        </details>
      )}
    </>
  );
}
