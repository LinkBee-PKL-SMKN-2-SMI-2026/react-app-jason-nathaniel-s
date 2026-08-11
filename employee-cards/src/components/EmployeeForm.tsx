import { useForm } from "react-hook-form";
import type { Employee } from "../types/Employee";

interface EmployeeFormProps {
  onAddEmployee: (newEmployee: Employee) => void;
}

type FormData = Omit<Employee, "id" | "isActive">;

export function EmployeeForm({ onAddEmployee }: EmployeeFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const newEmployee: Employee = {
      id: Date.now(),
      isActive: true,
      ...data,
    };

    onAddEmployee(newEmployee);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Tambah Karyawan Baru</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
          <input 
            type="text" 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? "border-red-500" : "border-slate-300"}`}
            placeholder="Masukkan nama..."
            {...register("name", { required: "Nama wajib diisi" })}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Role / Jabatan</label>
          <input 
            type="text" 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.role ? "border-red-500" : "border-slate-300"}`}
            placeholder="Masukkan jabatan..."
            {...register("role", { required: "Role wajib diisi" })}
          />
          {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Departemen</label>
          <select 
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.department ? "border-red-500" : "border-slate-300"}`}
            {...register("department", { required: "Departemen wajib dipilih" })}
          >
            <option value="">-- Pilih Departemen --</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Operations">Operations</option>
          </select>
          {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department.message}</p>}
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Simpan Data
        </button>
      </div>
    </form>
  );
}