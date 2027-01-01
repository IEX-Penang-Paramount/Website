import "./SourceList.css";

/** The external references behind a text, as `[{ title, url }]`. Renders nothing when empty. */
function SourceList({ sources = [] }) {
  if (sources.length === 0) return null;

  return (
    <div className="source-list">
      <h3 className="source-list__label">Sources</h3>
      <ul className="source-list__items">
        {sources.map(({ title, url }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noreferrer">
              {title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SourceList;
