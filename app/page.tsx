"use client";

import { useMemo, useState } from "react";

type Staff = {
  name: string;
  role: "CNA" | "LVN" | "RN";
  phone: string;
  status: "READY" | "PENDING" | "INACTIVE";
};

const initialStaff: Staff[] = [
  { name: "Donna Robinson", role: "LVN", phone: "6190000001", status: "READY" },
  { name: "Ashley Cruz", role: "CNA", phone: "6190000002", status: "READY" },
  { name: "Michael Reyes", role: "CNA", phone: "6190000003", status: "READY" },
  { name: "Sample RN", role: "RN", phone: "6190000004", status: "READY" },
];

export default function Home() {
  const [staffList, setStaffList] = useState<Staff[]>(initialStaff);
  const [targetRole, setTargetRole] = useState<"ALL" | "CNA" | "LVN" | "RN">("ALL");

  const [newStaff, setNewStaff] = useState<Staff>({
    name: "",
    role: "CNA",
    phone: "",
    status: "READY",
  });

  const [facility, setFacility] = useState("Reo Vista Healthcare Center");
  const [shift, setShift] = useState("PM");
  const [date, setDate] = useState("");
  const [pay, setPay] = useState("Instant Pay");
  const [customMessage, setCustomMessage] = useState("");

  const selectedStaff = useMemo(() => {
    return staffList.filter(
      (s) => s.status === "READY" && (targetRole === "ALL" || s.role === targetRole)
    );
  }, [staffList, targetRole]);

  const message = customMessage || `🚨 SHIFT REQUEST 🚨

📍 Facility: ${facility}
🕒 Shift: ${shift}
📅 Date: ${date || "[Enter Date]"}
💰 Pay: ${pay}

If you are available for this shift, please reply ASAP so we can confirm you now at the facility.

Thank you!
Light Staffing Agency`;

  function addStaff() {
    if (!newStaff.name || !newStaff.phone) {
      alert("Please enter staff name and phone number.");
      return;
    }

    setStaffList([...staffList, newStaff]);
    setNewStaff({ name: "", role: "CNA", phone: "", status: "READY" });
  }

  function deleteStaff(index: number) {
    setStaffList(staffList.filter((_, i) => i !== index));
  }

  function sendBlast() {
    alert(
      `Text blast prepared for ${selectedStaff.length} staff members.\n\nNext step: connect RingCentral API for real sending.`
    );
  }

  function copyNumbers() {
    navigator.clipboard.writeText(selectedStaff.map((s) => s.phone).join(", "));
    alert("Phone numbers copied.");
  }

  function copyMessage() {
    navigator.clipboard.writeText(message);
    alert("Message copied.");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h1 className="text-5xl font-black text-blue-700">LIGHT STAFFING</h1>
          <p className="text-slate-500 mt-2 text-lg">VA Text Blast Dashboard</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            <section className="bg-slate-50 rounded-2xl p-5 border">
              <h2 className="text-2xl font-black">1. Select Group</h2>

              <div className="grid grid-cols-2 gap-3 mt-4">
                {["ALL", "CNA", "LVN", "RN"].map((role) => (
                  <button
                    key={role}
                    onClick={() => setTargetRole(role as any)}
                    className={`rounded-xl p-4 font-black ${
                      targetRole === role
                        ? "bg-blue-700 text-white"
                        : "bg-white border text-slate-700"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>

              <div className="mt-5 bg-emerald-100 rounded-xl p-4">
                <p className="text-sm font-bold">Selected Ready Staff</p>
                <h2 className="text-4xl font-black text-emerald-700">
                  {selectedStaff.length}
                </h2>
              </div>

              <button
                onClick={copyNumbers}
                className="w-full mt-4 bg-slate-900 text-white rounded-xl p-4 font-black"
              >
                Copy Phone Numbers
              </button>
            </section>

            <section className="bg-slate-50 rounded-2xl p-5 border">
              <h2 className="text-2xl font-black">2. Shift Details</h2>

              <div className="space-y-3 mt-4">
                <input
                  value={facility}
                  onChange={(e) => setFacility(e.target.value)}
                  className="w-full border rounded-xl p-3"
                  placeholder="Facility"
                />

                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className="w-full border rounded-xl p-3"
                >
                  <option>AM</option>
                  <option>PM</option>
                  <option>NOC</option>
                  <option>AM/PM</option>
                  <option>PM/NOC</option>
                  <option>NOC/AM</option>
                </select>

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border rounded-xl p-3"
                />

                <input
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  className="w-full border rounded-xl p-3"
                  placeholder="Pay"
                />
              </div>
            </section>

            <section className="bg-slate-50 rounded-2xl p-5 border">
              <h2 className="text-2xl font-black">3. Send Message</h2>

              <textarea
                value={customMessage || message}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full h-64 border rounded-xl p-4 mt-4"
              />

              <button
                onClick={copyMessage}
                className="w-full mt-4 bg-slate-900 text-white rounded-xl p-4 font-black"
              >
                Copy Message
              </button>

              <button
                onClick={sendBlast}
                className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl p-5 text-2xl font-black shadow-xl"
              >
                SEND TEXT BLAST
              </button>
            </section>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <section className="bg-white border rounded-2xl p-5">
              <h2 className="text-2xl font-black">Add Staff</h2>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-4">
                <input
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  className="border rounded-xl p-3"
                  placeholder="Name"
                />

                <input
                  value={newStaff.phone}
                  onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                  className="border rounded-xl p-3"
                  placeholder="Phone"
                />

                <select
                  value={newStaff.role}
                  onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value as any })}
                  className="border rounded-xl p-3"
                >
                  <option>CNA</option>
                  <option>LVN</option>
                  <option>RN</option>
                </select>

                <button
                  onClick={addStaff}
                  className="bg-blue-700 text-white rounded-xl p-3 font-black"
                >
                  Add
                </button>
              </div>
            </section>

            <section className="bg-white border rounded-2xl p-5">
              <h2 className="text-2xl font-black">Ready Staff List</h2>

              <div className="mt-4 space-y-2 max-h-80 overflow-auto">
                {staffList.map((s, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-5 gap-2 items-center border rounded-xl p-3"
                  >
                    <p className="font-black col-span-2">{s.name}</p>
                    <p>{s.role}</p>
                    <p className="text-sm">{s.phone}</p>
                    <button
                      onClick={() => deleteStaff(index)}
                      className="bg-red-600 text-white rounded-lg px-3 py-1 font-bold"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}