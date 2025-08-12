// export default function Profile() {
//   return (
//     <main className="p-6 max-w-3xl mx-auto">
//       <div className="bg-white p-6 rounded shadow">
//         <h2 className="text-xl font-semibold">Your profile</h2>
//         <p className="text-sm text-slate-500 mt-2">
//           Edit your name, role, and contact preferences
//         </p>

//         <div className="mt-4 space-y-3">
//           <label className="block text-sm">
//             Name
//             <input
//               className="mt-1 p-2 border rounded w-full"
//               defaultValue="Rohit Kumar"
//             />
//           </label>
//           <label className="block text-sm">
//             Role
//             <select className="mt-1 p-2 border rounded w-full">
//               <option>Seller</option>
//               <option>Buyer</option>
//             </select>
//           </label>
//           <div className="flex gap-2">
//             <button className="px-3 py-1 rounded bg-brand text-white">
//               Save
//             </button>
//             <button className="px-3 py-1 rounded bg-slate-100">Cancel</button>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

export default function Profile() {
  return (
    <main className="p-6 max-w-3xl mx-auto bg-gray-50 min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-900">Your profile</h2>
        <p className="text-sm text-gray-500 mt-2">
          Edit your name, role, and contact preferences
        </p>

        <div className="mt-6 space-y-5">
          <label className="block text-sm font-medium text-gray-700">
            Name
            <input
              className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              defaultValue="Rohit Kumar"
              placeholder="Enter your name"
              type="text"
            />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Role
            <select
              className="mt-1 p-3 border border-gray-300 rounded-md w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              defaultValue="Seller"
            >
              <option>Seller</option>
              <option>Buyer</option>
            </select>
          </label>
          <div className="flex gap-4 mt-4">
            <button
              className="px-5 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              type="submit"
            >
              Save
            </button>
            <button
              className="px-5 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
              type="button"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
