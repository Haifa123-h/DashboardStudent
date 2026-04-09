export default function Card({ title, children }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h2 className="font-semibold mb-3">{title}</h2>
      {children}
    </div>
  );
}