export default function BuyerProfile() {
  // Prototype static profile
  const buyer = {
    name: "ACME Growth Partners",
    industry: "SaaS",
    location: "San Francisco",
    budget: "$1M-$5M",
    summary: "Focus on profitable SaaS businesses with strong retention.",
    metrics: { ARR: "500k-3M", NRR: "110%" },
    contact: "email",
  };

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded shadow">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-semibold">{buyer.name}</h2>
            <p className="text-sm text-slate-500">
              {buyer.industry} • {buyer.location}
            </p>
          </div>
          <div className="text-right">
            <div className="font-semibold">{buyer.budget}</div>
            <div className="text-xs text-slate-400">Budget</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold">Summary</h3>
            <p className="text-sm text-slate-600 mt-2">{buyer.summary}</p>

            <h4 className="font-semibold mt-4">Key metrics</h4>
            <ul className="text-sm text-slate-600 mt-2">
              <li>Target ARR: {buyer.metrics.ARR}</li>
              <li>NRR: {buyer.metrics.NRR}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Contact preferences</h3>
            <p className="text-sm text-slate-600 mt-2">{buyer.contact}</p>

            <div className="mt-4">
              <button className="px-3 py-1 rounded bg-brand text-white">
                Match & Start
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
