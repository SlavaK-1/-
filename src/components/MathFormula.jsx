import katex from "katex";

export default function MathFormula({ tex, block = false }) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: block,
  });

  if (block) {
    return <div className="eq" dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
