export default function StatsSection() {
  const stats = [
    { label: "Matches", value: "1.4 Crores+" },
    { label: "Tournaments", value: "8.7 Lakhs+" },
    { label: "Players", value: "4.2 Crores+" },
    { label: "Districts", value: "200+" },
    { label: "BCCI", value: "23+" },
    { label: "ICC", value: "52+" }
  ];

  return (
    <section className="bg-teal-700 text-white py-16 text-center">
      <h2 className="text-3xl font-bold mb-8">CricHeroes in Numbers</h2>
      <div className="flex flex-wrap justify-center gap-12">
        {stats.map((item, i) => (
          <div key={i}>
            <h3 className="text-2xl font-bold">{item.value}</h3>
            <p className="text-sm">{item.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm opacity-90">
        Join the world’s largest cricket network.
      </p>
    </section>
  );
}
