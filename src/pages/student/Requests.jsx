import { useState } from "react";

// 🔥 DATA
const initialRequests = [
  { id: 1, subject: "Grade Review - Algorithms", message: "Please recheck my exam.", status: "Pending" },
  { id: 2, subject: "Exam Conflict", message: "Two exams overlap.", status: "Approved" },
  { id: 3, subject: "Absence Justification", message: "Medical issue.", status: "Rejected" },
  { id: 4, subject: "Retake Request", message: "Need retake session.", status: "Pending" },
];

const responsesData = [
  { id: 1, requestId: 1, response: "Under review.", date: "2026-10-20" },
  { id: 2, requestId: 2, response: "Resolved successfully.", date: "2026-10-21" },
  { id: 3, requestId: 3, response: "Rejected due to missing docs.", date: "2026-10-22" },
];

export default function Requests() {
  const [requests, setRequests] = useState(initialRequests);
  const [editingId, setEditingId] = useState(null);
  const [selectedResponse, setSelectedResponse] = useState(null);

  const [form, setForm] = useState({
    subject: "",
    message: "",
  });

  // 🔹 CREATE
  const handleSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      ...form,
      status: "Pending",
    };

    setRequests([newRequest, ...requests]);
    setForm({ subject: "", message: "" });
  };

  // 🔹 EDIT
  const handleEdit = (req) => {
    setEditingId(req.id);
    setForm({ subject: req.subject, message: req.message });
  };

  const handleSave = () => {
    setRequests(
      requests.map((r) =>
        r.id === editingId ? { ...r, ...form } : r
      )
    );
    setEditingId(null);
    setForm({ subject: "", message: "" });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm({ subject: "", message: "" });
  };

  return (
    <div className="space-y-6 transition-colors duration-200">

      {/* 🔥 GRID LAYOUT */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* 📝 FORM */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5">
          <h2 className="font-bold mb-4 text-gray-900 dark:text-gray-100">
            {editingId ? "Edit Request" : "Create Request"}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">Subject</label>
              <input
                type="text"
                placeholder="Ex: Grade Review"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                className="border dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-3 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">Message</label>
              <textarea
                placeholder="Describe your request..."
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="border dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-3 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
              />
            </div>

            <div className="pt-2">
              {editingId ? (
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20"
                  >
                    Save Changes
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 py-3 rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button 
                  type="submit"
                  className="w-full bg-secondary hover:bg-secondary/90 text-dark py-3 rounded-xl font-bold transition-all shadow-lg shadow-secondary/20"
                >
                  Submit Request
                </button>
              )}
            </div>

          </form>
        </div>

        {/* 📜 HISTORY TABLE */}
        <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow dark:shadow-gray-800 border border-transparent dark:border-gray-800 overflow-hidden">
          <h2 className="font-bold mb-4 text-gray-900 dark:text-gray-100">Requests History</h2>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">

              <thead className="bg-slate-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                <tr>
                  <th className="p-3 text-left">Subject</th>
                  <th className="text-center">Status</th>
                  <th className="text-right p-3">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y dark:divide-gray-800">
                {requests?.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors">

                    <td className="p-3 font-semibold text-gray-800 dark:text-gray-200">
                      {r.subject}
                    </td>

                    <td className="text-center">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-bold
                          ${
                            r.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400"
                              : r.status === "Approved"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                              : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                          }`}
                      >
                        {r.status}
                      </span>
                    </td>

                    <td className="p-3 text-right">
                      <div className="flex justify-end gap-3">
                        <button
                          onClick={() => handleEdit(r)}
                          className="p-2 text-primary dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                          title="Edit"
                        >
                          ✎
                        </button>

                        <button
                          onClick={() =>
                            setSelectedResponse(
                              responsesData.find(
                                (res) => res.requestId === r.id
                              )
                            )
                          }
                          className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                          title="View Response"
                        >
                          👁
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

      </div>

      {/* 🔥 ADMIN RESPONSES TABLE */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5 overflow-hidden">
        <h2 className="font-bold mb-4 text-gray-900 dark:text-gray-100">
          Administration Responses
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">

            <thead className="bg-slate-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="p-3 text-left">Request</th>
                <th className="text-left">Response</th>
                <th className="text-right p-3">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y dark:divide-gray-800">
              {responsesData.map((res) => {
                const req = requests.find(
                  (r) => r.id === res.requestId
                );

                return (
                  <tr key={res.id} className="hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors">

                    <td className="p-3 font-semibold text-gray-800 dark:text-gray-200">
                      {req?.subject}
                    </td>

                    <td className="py-3 text-gray-600 dark:text-gray-400">{res.response}</td>

                    <td className="p-3 text-right text-gray-500 dark:text-gray-500">{res.date}</td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>
      </div>

      {/* 🔥 MODAL (CONSULT) */}
      {selectedResponse && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl w-full max-w-md shadow-2xl border border-transparent dark:border-white/5">
            <h2 className="font-bold text-xl mb-4 text-gray-900 dark:text-gray-100">Response Details</h2>

            <div className="bg-slate-50 dark:bg-gray-800/50 p-4 rounded-xl mb-6 border border-slate-100 dark:border-gray-800">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {selectedResponse.response}
              </p>
            </div>

            <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-8">
              <span>Date received:</span>
              <span className="font-semibold">{selectedResponse.date}</span>
            </div>

            <button
              onClick={() => setSelectedResponse(null)}
              className="w-full bg-primary hover:bg-primary/90 text-white px-4 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20"
            >
              Close
            </button>
          </div>

        </div>
      )}

    </div>
  );
}