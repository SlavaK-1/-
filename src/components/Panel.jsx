export default function Panel({ id, title, children }) {
  return (
    <section id={id} className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
