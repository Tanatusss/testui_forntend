export default function JsonViewer({ data, title }) {
  return (
    <div>
      {title ? <h4>{title}</h4> : null}
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
