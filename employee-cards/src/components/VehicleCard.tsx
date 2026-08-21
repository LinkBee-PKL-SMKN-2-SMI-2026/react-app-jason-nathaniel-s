interface Vehicle {
  id: string;
  name: string;
  brand: string;
  plateNumber: string;
  transmission: "MANUAL" | "AUTOMATIC";
  category: {
    id: string;
    name: string;
  };
}

interface VehicleCardProps {
  vehicle: Vehicle;
  onDelete: (id: string) => void;
}

export default function VehicleCard({ vehicle, onDelete }: VehicleCardProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-start gap-4">
      <div>
        <h3 className="text-lg font-bold text-slate-800">{vehicle.name}</h3>
        <p className="text-slate-600 text-sm">Merek: {vehicle.brand}</p>
        <p className="text-slate-600 text-sm">Plat: {vehicle.plateNumber}</p>
        <p className="text-slate-600 text-sm">Transmisi: {vehicle.transmission}</p>
        <p className="text-slate-600 text-sm">Kategori: {vehicle.category.name}</p>
      </div>
      <button
        onClick={() => onDelete(vehicle.id)}
        className="bg-red-500 hover:bg-red-700 text-white text-sm font-bold py-2 px-3 rounded-lg shrink-0 transition-colors"
      >
        Hapus
      </button>
    </div>
  );
}