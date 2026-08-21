import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import VehicleForm from "./components/VehicleForm";
import VehicleCard from "./components/VehicleCard";

// ⬇️ GANTI DENGAN TOKEN ADMIN ASLI
const ADMIN_TOKEN = import.meta.env.VITE_ADMIN_TOKEN;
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

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // ⬇️ PERHATIKAN: response.data.data (karena API bungkus dengan { success, message, data })
  const fetchVehicles = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  // POST
  const handleAddVehicle = async (formData: {
    name: string;
    brand: string;
    plateNumber: string;
    transmission: "MANUAL" | "AUTOMATIC";
    categoryId: string;
  }) => {
    try {
      await axios.post(
        "https://rent-car-pkl.linkbee.id/api/vehicles",
        formData,
        {
          headers: {
            Authorization: `Bearer ${ADMIN_TOKEN}`,
            "Content-Type": "application/json",
          },
        }
      );
      fetchVehicles();
      alert("Kendaraan berhasil ditambahkan!");
    } catch (err: any) {
      if (err.response) {
        alert(
          `Gagal menambahkan: ${err.response.data.message || "Terjadi kesalahan"}`
        );
      } else {
        alert("Gagal menambahkan kendaraan. Cek jaringan.");
      }
    }
  };

  // DELETE
  const handleDeleteVehicle = async (id: string) => {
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
        alert(
          `Gagal menghapus: ${err.response.data.message || "Terjadi kesalahan"}`
        );
      } else {
        alert("Gagal menghapus kendaraan. Cek jaringan.");
      }
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        Katalog Kendaraan
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <VehicleForm onAddVehicle={handleAddVehicle} />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-800 mb-4">
            Daftar Kendaraan
          </h2>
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
      </div>
    </div>
  );
}