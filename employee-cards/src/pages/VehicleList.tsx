import { useEffect, useState } from "react";
import axios from "axios";
import VehicleCard from "../components/VehicleCard";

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

export default function VehicleList() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchVehicles = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await axios.get(
        "https://rent-car-pkl.linkbee.id/api/vehicles"
      );
      setVehicles(response.data.data);
    } catch (err: any) {
      setError(err.message || "Gagal mengambil data kendaraan");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleDeleteVehicle = async (id: string) => {
    const ADMIN_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ODc0NmQyMC1lZTZjLTQzMjUtYWEwOC1lYzg2N2IxODM0ZmUiLCJlbWFpbCI6ImFkbWluQHJlbnRjYXIuY29tIiwiaWF0IjoxNzg3MzExMTI2LCJleHAiOjE3ODczMTIwMjZ9.AOMjPZG-2GrBYNAdyMOcKRYwau-kpp-mc76gpuEwt0c";

    if (!window.confirm("Yakin ingin menghapus kendaraan ini?")) {
      return;
    }
    try {
      await axios.delete(
        `https://rent-car-pkl.linkbee.id/api/vehicles/${id}`,
        {
          headers: {
            Authorization: `Bearer ${ADMIN_TOKEN}`,
          },
        }
      );
      fetchVehicles();
      alert("Kendaraan berhasil dihapus!");
    } catch (err: any) {
      if (err.response) {
        alert(`Gagal menghapus: ${err.response.data.message || "Terjadi kesalahan"}`);
      } else {
        alert("Gagal menghapus kendaraan. Cek jaringan.");
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Daftar Kendaraan</h2>
      {isLoading && <p className="text-slate-500">Memuat data...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!isLoading && !error && (
        <div className="space-y-4">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onDelete={() => handleDeleteVehicle(vehicle.id)}
            />
          ))}
          {vehicles.length === 0 && (
            <p className="text-slate-500">Belum ada kendaraan.</p>
          )}
        </div>
      )}
    </div>
  );
}