export default function StatCard({ title, value, icon, trend }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-secondary hover:shadow-md transition-all duration-200">
      
      {/* Top section */}
      <div className="flex justify-between items-center">
        <h3 className="text-sm text-gray-500">{title}</h3>
        {icon && <span className="text-primary text-lg">{icon}</span>}
      </div>

      {/* Main value */}
      <p className="text-2xl font-bold text-dark mt-2">
        {value}
      </p>

      {/* Optional trend */}
      {trend && (
        <p className="text-xs text-green-500 mt-1">
          {trend}
        </p>
      )}
    </div>
  );
}