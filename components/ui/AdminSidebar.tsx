"use client";

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-screen p-6">
      <h2 className="text-xl font-bold mb-6">Student Attendance</h2>

      <nav className="space-y-3">
        <div className="font-medium text-slate-700 cursor-pointer">
          Dashboard
        </div>
        <div className="text-slate-500 cursor-pointer">
          Students
        </div>
        <div className="text-slate-500 cursor-pointer">
          Attendance
        </div>
        <div className="text-slate-500 cursor-pointer">
          Settings
        </div>
      </nav>
    </aside>
  );
}
