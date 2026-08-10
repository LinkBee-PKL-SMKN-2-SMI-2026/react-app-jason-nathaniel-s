// Interface untuk mendefinisikan props yang diterima komponen
interface EmployeeProps {
  name: string;
  role: string;
  department: string;
  isActive: boolean;
}

// Object mapping warna departemen
// Menggunakan class Tailwind yang UTUH (bukan potongan string)
const departmentColors: Record<string, string> = {
  IT: "border-blue-500",
  HR: "border-pink-500",
  Finance: "border-green-500",
  Marketing: "border-orange-500",
  Operations: "border-purple-500",
};

// Fallback warna jika departemen tidak dikenal
const defaultBorderColor = "border-slate-300";

export function EmployeeCard({ name, role, department, isActive }: EmployeeProps) {
  // Ambil warna border berdasarkan departemen, atau gunakan fallback
  const borderColor = departmentColors[department] || defaultBorderColor;

  // Template literal untuk status badge
  const statusBadge = isActive
    ? "bg-emerald-100 text-emerald-700"
    : "bg-red-100 text-red-700";

  const statusText = isActive ? "Aktif" : "Nonaktif";

  return (
    <div
      className={`
        bg-white
        rounded-xl
        shadow-sm
        border-l-4
        p-5
        transition-shadow
        hover:shadow-md
        ${borderColor}
      `}
    >
      {/* Nama Karyawan */}
      <h3 className="text-lg font-semibold text-slate-800 mb-1">
        {name}
      </h3>

      {/* Role */}
      <p className="text-sm text-slate-500 mb-3">
        {role}
      </p>

      {/* Badge Status */}
      <span
        className={`
          inline-block
          px-2.5
          py-0.5
          rounded-full
          text-xs
          font-medium
          ${statusBadge}
        `}
      >
        {statusText}
      </span>

      {/* Nama Departemen */}
      <div className="mt-3 pt-3 border-t border-slate-100">
        <span className="text-xs text-slate-400 uppercase tracking-wider">
          Departemen
        </span>
        <p className="text-sm font-medium text-slate-600 mt-0.5">
          {department}
        </p>
      </div>
    </div>
  );
}