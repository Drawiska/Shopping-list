export default function ListHeader({ title, subtitle, right }) {
  return (
    <div className="row-between" style={{ marginBottom: 12 }}>
      <div>
        <h1>{title}</h1>
        {subtitle && <div className="subtitle">{subtitle}</div>}
      </div>
      <div>{right}</div>
    </div>
  );
}
