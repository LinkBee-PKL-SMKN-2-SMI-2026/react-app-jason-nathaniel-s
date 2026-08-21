import type { Vehicle } from "../types/Vehicle";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold text-slate-800">{vehicle.name}</h3>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${vehicle.transmission === "AUTOMATIC" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>
          {vehicle.transmission}
        </span>
      </div>
      
      <div className="space-y-1 text-sm text-slate-600">
        <p><span className="font-medium text-slate-800">Merek:</span> {vehicle.brand}</p>
        <p><span className="font-medium text-slate-800">Plat:</span> {vehicle.plateNumber}</p>
        <p><span className="font-medium text-slate-800">Kategori:</span> {vehicle.category.name}</p>
      </div>
    </div>
  );
}