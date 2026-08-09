export default function TestimonialCard({ name, role, review }) {
  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
      <p className="text-gray-300 italic">"{review}"</p>

      <div className="mt-6">
        <h3 className="text-white font-bold">{name}</h3>
        <p className="text-purple-400 text-sm">{role}</p>
      </div>
    </div>
  );
}