// export default function BuyerCard({ buyer, onAccept, onReject }) {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <div className="flex items-start gap-4">
//         <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center font-semibold">
//           {buyer.name
//             .split(" ")
//             .slice(0, 2)
//             .map((w) => w[0])
//             .join("")}
//         </div>
//         <div className="flex-1">
//           <div className="flex justify-between items-start">
//             <div>
//               <div className="font-semibold">{buyer.name}</div>
//               <div className="text-xs text-slate-500">
//                 {buyer.industry} • {buyer.location}
//               </div>
//             </div>
//             <div className="text-right">
//               <div className="font-semibold">{buyer.budget}</div>
//               <div className="text-xs text-slate-400">Budget</div>
//             </div>
//           </div>

//           <p className="mt-3 text-sm text-slate-600">{buyer.tagline}</p>

//           <div className="mt-4 flex items-center gap-2">
//             <button
//               onClick={onReject}
//               className="px-3 py-1 rounded bg-slate-100"
//             >
//               Reject
//             </button>
//             <button
//               onClick={onAccept}
//               className="px-3 py-1 rounded bg-brand text-white"
//             >
//               Accept
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

export default function BuyerCard({ buyer, onAccept, onReject }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-semibold text-lg text-gray-700 select-none">
          {buyer.name
            .split(" ")
            .slice(0, 2)
            .map((w) => w[0])
            .join("")}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <div className="font-semibold text-gray-900 text-lg">
                {buyer.name}
              </div>
              <div className="text-xs text-gray-500">
                {buyer.industry} • {buyer.location}
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-gray-900">{buyer.budget}</div>
              <div className="text-xs text-gray-400">Budget</div>
            </div>
          </div>

          <p className="mt-3 text-sm text-gray-700">{buyer.tagline}</p>

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={onReject}
              className="px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
            >
              Reject
            </button>
            <button
              onClick={onAccept}
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
