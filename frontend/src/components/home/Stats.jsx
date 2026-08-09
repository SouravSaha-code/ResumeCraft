export default function Stats() {
  const stats = [
    { number: "50K+", label: "Users" },
    { number: "95%", label: "ATS Score" },
    { number: "100+", label: "Templates" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-slate-900 rounded-xl p-8 text-center border border-slate-700"
          >
            <h2 className="text-4xl font-bold text-purple-500">
              {item.number}
            </h2>

            <p className="text-gray-400 mt-3">
              {item.label}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}