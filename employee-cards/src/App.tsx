import { EmployeeCard } from "./components/EmployeeCard";

// Interface untuk mendefinisikan bentuk data karyawan
interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  isActive: boolean;
}

// Data karyawan dengan 5 departemen berbeda
const employees: Employee[] = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Frontend Developer",
    department: "IT",
    isActive: true,
  },
  {
    id: 2,
    name: "Siti Rahayu",
    role: "HR Specialist",
    department: "HR",
    isActive: true,
  },
  {
    id: 3,
    name: "Ahmad Fauzi",
    role: "Financial Analyst",
    department: "Finance",
    isActive: false,
  },
  {
    id: 4,
    name: "Diana Putri",
    role: "Digital Marketing Lead",
    department: "Marketing",
    isActive: true,
  },
  {
    id: 5,
    name: "Rizki Pratama",
    role: "Operations Manager",
    department: "Operations",
    isActive: true,
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2 text-center">
          Daftar Karyawan
        </h1>
        <p className="text-slate-500 text-center mb-8">
          Menampilkan karyawan dari berbagai departemen
        </p>

        {/* Render list karyawan menggunakan map() */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              name={employee.name}
              role={employee.role}
              department={employee.department}
              isActive={employee.isActive}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;