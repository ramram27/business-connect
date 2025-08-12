// //

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation"; // updated import

// export default function Onboarding() {
//   const [step, setStep] = useState(0);
//   const [role, setRole] = useState(null);
//   const [answers, setAnswers] = useState({});
//   const router = useRouter();

//   function setAns(k, v) {
//     setAnswers((a) => ({ ...a, [k]: v }));
//   }

//   function finish() {
//     if (typeof window !== "undefined") {
//       localStorage.setItem("bc_onboard", JSON.stringify({ role, answers }));
//     }
//     router.push("/dashboard");
//   }

//   return (
//     <div className="max-w-2xl mx-auto p-6">
//       <div className="bg-white p-6 rounded shadow">
//         <h2 className="text-xl font-semibold">Onboarding</h2>
//         <p className="text-sm text-slate-500">
//           Quick setup to surface the right matches
//         </p>

//         {/* Step 0: Choose role */}
//         {step === 0 && (
//           <div className="grid grid-cols-2 gap-4 mt-6">
//             <button
//               onClick={() => {
//                 setRole("seller");
//                 setStep(1);
//               }}
//               className="p-4 rounded bg-emerald-50"
//             >
//               I&#39;m a Seller
//               <div className="text-xs text-slate-500">
//                 I want to sell a business
//               </div>
//             </button>
//             <button
//               onClick={() => {
//                 setRole("buyer");
//                 setStep(1);
//               }}
//               className="p-4 rounded bg-sky-50"
//             >
//               I&#39;m a Buyer
//               <div className="text-xs text-slate-500">I want to acquire</div>
//             </button>
//           </div>
//         )}

//         {/* Step 1: Info form */}
//         {step === 1 && (
//           <div className="mt-4 space-y-3">
//             {role === "seller" ? (
//               <>
//                 <label className="block text-sm">
//                   Business name
//                   <input
//                     onChange={(e) => setAns("businessName", e.target.value)}
//                     className="mt-1 p-2 border rounded w-full"
//                   />
//                 </label>
//                 <label className="block text-sm">
//                   Industry
//                   <input
//                     onChange={(e) => setAns("industry", e.target.value)}
//                     className="mt-1 p-2 border rounded w-full"
//                   />
//                 </label>
//                 <label className="block text-sm">
//                   Asking price
//                   <input
//                     onChange={(e) => setAns("asking", e.target.value)}
//                     className="mt-1 p-2 border rounded w-full"
//                   />
//                 </label>
//               </>
//             ) : (
//               <>
//                 <label className="block text-sm">
//                   Buyer name
//                   <input
//                     onChange={(e) => setAns("buyerName", e.target.value)}
//                     className="mt-1 p-2 border rounded w-full"
//                   />
//                 </label>
//                 <label className="block text-sm">
//                   Industry focus
//                   <input
//                     onChange={(e) => setAns("industryFocus", e.target.value)}
//                     className="mt-1 p-2 border rounded w-full"
//                   />
//                 </label>
//                 <label className="block text-sm">
//                   Budget range
//                   <input
//                     onChange={(e) => setAns("budget", e.target.value)}
//                     className="mt-1 p-2 border rounded w-full"
//                   />
//                 </label>
//               </>
//             )}
//             <div className="flex justify-between">
//               <button
//                 onClick={() => setStep(0)}
//                 className="px-3 py-1 rounded bg-slate-100"
//               >
//                 Back
//               </button>
//               <button
//                 onClick={() => setStep(2)}
//                 className="px-3 py-1 rounded bg-brand text-white"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Step 2: Final details */}
//         {step === 2 && (
//           <div className="mt-4 space-y-3">
//             <label className="block text-sm">
//               Timeline
//               <select
//                 onChange={(e) => setAns("timeline", e.target.value)}
//                 className="mt-1 p-2 border rounded w-full"
//               >
//                 <option>1-3 months</option>
//                 <option>3-6 months</option>
//                 <option>6-12 months</option>
//               </select>
//             </label>
//             <label className="block text-sm">
//               Top priorities
//               <input
//                 onChange={(e) => setAns("priorities", e.target.value)}
//                 placeholder="e.g. recurring revenue"
//                 className="mt-1 p-2 border rounded w-full"
//               />
//             </label>
//             <div className="flex justify-between">
//               <button
//                 onClick={() => setStep(1)}
//                 className="px-3 py-1 rounded bg-slate-100"
//               >
//                 Back
//               </button>
//               <button
//                 onClick={finish}
//                 className="px-3 py-1 rounded bg-brand text-white"
//               >
//                 Finish
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState(null);
  const [answers, setAnswers] = useState({});
  const router = useRouter();

  function setAns(k, v) {
    setAnswers((a) => ({ ...a, [k]: v }));
  }

  function finish() {
    if (typeof window !== "undefined") {
      localStorage.setItem("bc_onboard", JSON.stringify({ role, answers }));
    }
    router.push("/dashboard");
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-900">Onboarding</h2>
        <p className="text-sm text-gray-600 mt-2">
          Quick setup to surface the right matches
        </p>

        {/* Step 0: Choose role */}
        {step === 0 && (
          <div className="grid grid-cols-2 gap-6 mt-6">
            <button
              onClick={() => {
                setRole("seller");
                setStep(1);
              }}
              className="p-6 rounded-lg bg-emerald-100 hover:bg-emerald-200 transition text-gray-900 font-semibold"
            >
              I&#39;m a Seller
              <div className="text-xs text-gray-600 mt-1">
                I want to sell a business
              </div>
            </button>
            <button
              onClick={() => {
                setRole("buyer");
                setStep(1);
              }}
              className="p-6 rounded-lg bg-sky-100 hover:bg-sky-200 transition text-gray-900 font-semibold"
            >
              I&#39;m a Buyer
              <div className="text-xs text-gray-600 mt-1">
                I want to acquire
              </div>
            </button>
          </div>
        )}

        {/* Step 1: Info form */}
        {step === 1 && (
          <div className="mt-6 space-y-5">
            {role === "seller" ? (
              <>
                <label className="block text-sm font-medium text-gray-700">
                  Business name
                  <input
                    onChange={(e) => setAns("businessName", e.target.value)}
                    className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                    placeholder="Enter your business name"
                  />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                  Industry
                  <input
                    onChange={(e) => setAns("industry", e.target.value)}
                    className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                    placeholder="Enter your industry"
                  />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                  Asking price
                  <input
                    onChange={(e) => setAns("asking", e.target.value)}
                    className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                    placeholder="Enter your asking price"
                  />
                </label>
              </>
            ) : (
              <>
                <label className="block text-sm font-medium text-gray-700">
                  Buyer name
                  <input
                    onChange={(e) => setAns("buyerName", e.target.value)}
                    className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                    placeholder="Enter buyer name"
                  />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                  Industry focus
                  <input
                    onChange={(e) => setAns("industryFocus", e.target.value)}
                    className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                    placeholder="Enter industry focus"
                  />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                  Budget range
                  <input
                    onChange={(e) => setAns("budget", e.target.value)}
                    className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                    placeholder="Enter your budget range"
                  />
                </label>
              </>
            )}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setStep(0)}
                className="px-5 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
              >
                Back
              </button>
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2 rounded-md bg-brand text-white hover:bg-brand-dark transition"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Final details */}
        {step === 2 && (
          <div className="mt-6 space-y-5">
            <label className="block text-sm font-medium text-gray-700">
              Timeline
              <select
                onChange={(e) => setAns("timeline", e.target.value)}
                className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                defaultValue="1-3 months"
              >
                <option>1-3 months</option>
                <option>3-6 months</option>
                <option>6-12 months</option>
              </select>
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Top priorities
              <input
                onChange={(e) => setAns("priorities", e.target.value)}
                placeholder="e.g. recurring revenue"
                className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </label>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
              >
                Back
              </button>
              <button
                onClick={finish}
                className="px-5 py-2 rounded-md bg-brand text-white hover:bg-brand-dark transition"
              >
                Finish
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
