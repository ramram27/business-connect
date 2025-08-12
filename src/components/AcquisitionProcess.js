// export default function AcquisitionProcess() {
//   const deal = {
//     buyer: { name: "ACME Growth Partners", industry: "SaaS" },
//     status: "Due diligence",
//     estimatedClose: "3 months",
//     health: "On track",
//     nextSteps: ["Sign NDA", "Share financials"],
//   };

//   return (
//     <main className="p-6 max-w-6xl mx-auto">
//       <h2 className="text-2xl font-semibold">Acquisition Workspace</h2>
//       <div className="mt-4 grid grid-cols-12 gap-6">
//         <div className="col-span-8 bg-white p-4 rounded shadow">
//           <div className="flex items-center justify-between">
//             <div>
//               <div className="font-semibold">Deal with {deal.buyer.name}</div>
//               <div className="text-sm text-slate-500">
//                 Status: {deal.status}
//               </div>
//             </div>
//             <div className="text-sm">
//               Est close: <strong>{deal.estimatedClose}</strong>
//             </div>
//           </div>

//           <div className="mt-4">
//             <h4 className="font-semibold">Pipeline</h4>
//             <ol className="mt-3 list-decimal pl-5 text-sm text-slate-600">
//               <li>Intro & NDA</li>
//               <li>Docs & review</li>
//               <li>LOI</li>
//               <li>Due diligence</li>
//               <li>Close</li>
//             </ol>
//           </div>

//           <div className="mt-6">
//             <h4 className="font-semibold">AI Tools</h4>
//             <p className="text-sm text-slate-500 mt-2">
//               Document analyzer, LOI generator and call summarizer (stubs for
//               integration).
//             </p>
//             <div className="mt-3 flex gap-2">
//               <button className="px-3 py-1 rounded bg-slate-100">
//                 Analyze document
//               </button>
//               <button className="px-3 py-1 rounded bg-slate-100">
//                 Generate LOI
//               </button>
//             </div>
//           </div>
//         </div>

//         <aside className="col-span-4">
//           <div className="bg-white p-4 rounded shadow">
//             <div className="text-xs text-slate-500">Buyer</div>
//             <div className="font-semibold">{deal.buyer.name}</div>
//             <div className="text-xs text-slate-500 mt-3">Deal health</div>
//             <div className="mt-2 text-sm">{deal.health}</div>

//             <div className="mt-4">
//               <div className="text-xs text-slate-500">Next steps</div>
//               <ul className="mt-2 text-sm list-disc pl-5">
//                 {deal.nextSteps.map((s, i) => (
//                   <li key={i}>{s}</li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </aside>
//       </div>
//     </main>
//   );
// }

import React, { useState } from "react";
import AIAnalyzer from "./AIAnalyzer";

const STAGES = [
  {
    id: "initial",
    title: "Initial Contact",
    description: "Establish communication and share preliminary terms.",
    tasks: ["Schedule call", "Share initial terms"],
  },
  {
    id: "dueDiligence",
    title: "Due Diligence",
    description: "Upload documents and review AI summary.",
    tasks: ["Upload financials", "Review AI summary"],
  },
  {
    id: "negotiation",
    title: "Negotiation",
    description: "Finalize key terms.",
    tasks: ["Review term suggestions", "Agree final terms"],
  },
  {
    id: "closing",
    title: "Closing",
    description: "Sign documents and transfer funds.",
    tasks: ["Sign agreements", "Transfer funds"],
  },
];

export default function AcquisitionProcess({
  matchedBuyer,
  dealStage = "initial",
  setDealStage = () => {},
}) {
  const [current, setCurrent] = useState(dealStage || "initial");

  const advance = (stageId) => {
    const idx = STAGES.findIndex((s) => s.id === stageId);
    const next = STAGES[idx + 1];
    if (next) {
      setCurrent(next.id);
      setDealStage(next.id);
    } else {
      setCurrent("closing");
      setDealStage("closing");
      alert("Deal reached closing (demo)");
    }
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-brand mb-4">
        Acquisition with {matchedBuyer.name}
      </h2>

      <div className="space-y-4">
        {STAGES.map((stage) => (
          <div
            key={stage.id}
            className={`p-4 rounded ${
              current === stage.id
                ? "bg-blue-50 border-l-4 border-brand"
                : "bg-gray-50"
            }`}
          >
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold text-lg">{stage.title}</h3>
                <p className="text-gray-600">{stage.description}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Tasks</div>
                <div className="font-medium">{stage.tasks.length}</div>
              </div>
            </div>

            <ul className="list-disc pl-6 mt-2 text-gray-700">
              {stage.tasks.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>

            {stage.id === "dueDiligence" && <AIAnalyzer />}

            <div className="mt-3">
              <button
                className="btn bg-green-500 text-white"
                onClick={() => advance(stage.id)}
                disabled={current !== stage.id}
              >
                {current === stage.id ? "Complete Stage" : "Start Stage"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
