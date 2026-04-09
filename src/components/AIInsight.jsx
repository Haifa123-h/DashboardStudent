export default function AIInsight({ text }) {
  return (
    <div className="bg-primary text-white p-6 rounded-xl shadow-lg relative overflow-hidden">

      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-20 rounded-full blur-2xl"></div>

      {/* Title */}
      <h2 className="text-lg font-semibold text-secondary mb-2">
        🤖 AI Insights
      </h2>

      {/* Content */}
      <p className="text-sm leading-relaxed">
        {text}
      </p>
    </div>
  );
}