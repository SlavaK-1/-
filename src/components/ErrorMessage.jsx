// src/components/ErrorMessage.jsx
export default function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <p id="error-box" role="alert">
      {message}
    </p>
  );
}
