export default function FeatureCard({ title, description }) {
  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:border-purple-500 transition">
      <h3 className="text-xl font-bold text-white">
        {title}
      </h3>

      <p className="text-gray-400 mt-3">
        {description}
      </p>
    </div>
  );
}