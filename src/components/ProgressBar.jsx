export default function ProgressBar({ value, max, onReset }) {
  function handleReset() {
    if (window.confirm("Сбросить весь прогресс?")) {
      onReset();
    }
  }

  return (
    <div className="progress">
      <div className="progress-head">
        <span>
          Общий прогресс: <strong>{value}</strong> из {max}
        </span>
        <button type="button" className="btn btn-ghost" onClick={handleReset}>
          Сбросить прогресс
        </button>
      </div>
      <progress value={value} max={max || 1} style={{ width: "100%", height: "14px" }} />
    </div>
  );
}
