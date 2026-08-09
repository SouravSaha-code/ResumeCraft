export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      text: "ResumeCraft helped me land interviews within a week.",
    },
    {
      name: "Priya Das",
      text: "The ATS score feature is amazing and easy to use.",
    },
    {
      name: "Amit Roy",
      text: "Beautiful templates and instant PDF export.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center text-white">
        What Users Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-slate-900 p-6 rounded-xl border border-slate-700"
          >
            <h3 className="text-xl font-semibold text-purple-400">
              {review.name}
            </h3>

            <p className="text-gray-400 mt-3">
              "{review.text}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}