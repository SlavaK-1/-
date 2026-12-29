// src/components/Loader.jsx
export default function Loader({ text = "Загрузка задач..." }) {
  return <p className="loader">{text}</p>;
}
