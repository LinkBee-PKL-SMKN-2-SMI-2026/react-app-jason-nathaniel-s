import { useState } from "react";
import type { Employee } from "./types/Employee";
import { EmployeeCard } from "./components/EmployeeCard";
import { EmployeeForm } from "./components/EmployeeForm";

const initialEmployees: Employee[] = [
  { id: 1, name: "Budi Santoso", role: "Frontend Developer", department: "IT", isActive: true },
  { id: 2, name: "Siti Rahayu", role: "HR Specialist", department: "HR", isActive: true },
  { id: 3, name: "Ahmad Fauzi", role: "Financial Analyst", department: "Finance", isActive: false },
  { id: 4, name: "Diana Putri", role: "Digital Marketing Lead", department: "Marketing", isActive: true },
  { id: 5, name: "Rizki Pratama", role: "Operations Manager", department: "Operations", isActive: true },
];

function App() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);

  const handleAddEmployee = (newEmployee: Employee) => {
    setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2 text-center">
          Manajemen Karyawan
        </h1>
        <p className="text-slate-500 text-center mb-10">
          Tambahkan karyawan baru melalui form di samping
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <EmployeeForm onAddEmployee={handleAddEmployee} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {employees.map((employee) => (
                <EmployeeCard key={employee.id} employee={employee} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;