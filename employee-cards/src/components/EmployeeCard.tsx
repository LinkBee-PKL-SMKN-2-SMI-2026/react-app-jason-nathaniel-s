import type { Employee } from "../types/Employee";

const departmentColors: Record<string, string> = {
  IT: "border-blue-500",
  HR: "border-pink-500",
  Finance: "border-green-500",
  Marketing: "border-orange-500",
  Operations: "border-purple-500",
};
const defaultBorderColor = "border-slate-300";

interface EmployeeCardProps {
  employee: Employee;
}

export function EmployeeCard({ employee }: EmployeeCardProps) {
  const { name, role, department, isActive } = employee;
  
  const borderColor = departmentColors[department] || defaultBorderColor;
  const statusBadge = isActive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700";
  const statusText = isActive ? "Aktif" : "Nonaktif";

  return (
    <div className={`bg-white rounded-xl shadow-sm border-l-4 p-5 transition-shadow hover:shadow-md ${borderColor}`}>
      <h3 className="text-lg font-semibold text-slate-800 mb-1">{name}</h3>
      <p className="text-sm text-slate-500 mb-3">{role}</p>
      
      <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadge}`}>
        {statusText}
      </span>

      <div className="mt-3 pt-3 border-t border-slate-100">
        <span className="text-xs text-slate-400 uppercase tracking-wider">Departemen</span>
        <p className="text-sm font-medium text-slate-600 mt-0.5">{department}</p>
      </div>
    </div>
  );
}