// export default function Settings() {
//   return (
//     <main className="p-6 max-w-4xl mx-auto">
//       <div className="bg-white p-6 rounded shadow">
//         <h2 className="text-xl font-semibold">Settings</h2>
//         <div className="mt-4 space-y-3 text-sm">
//           <div className="flex justify-between items-center">
//             <div>Notification emails</div>
//             <input type="checkbox" defaultChecked />
//           </div>
//           <div className="flex justify-between items-center">
//             <div>Connect Google Drive</div>
//             <button className="px-3 py-1 rounded bg-slate-100">Connect</button>
//           </div>
//           <div className="flex justify-between items-center">
//             <div>Export data</div>
//             <button className="px-3 py-1 rounded bg-slate-100">Export</button>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

export default function Settings() {
  return (
    <main className="p-6 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-900">Settings</h2>
        <div className="mt-6 space-y-6 text-base text-gray-700">
          <div className="flex justify-between items-center">
            <label htmlFor="notificationEmails" className="cursor-pointer">
              Notification emails
            </label>
            <input
              id="notificationEmails"
              type="checkbox"
              defaultChecked
              className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-between items-center">
            <div>Connect Google Drive</div>
            <button
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
              type="button"
            >
              Connect
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div>Export data</div>
            <button
              className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition"
              type="button"
            >
              Export
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
