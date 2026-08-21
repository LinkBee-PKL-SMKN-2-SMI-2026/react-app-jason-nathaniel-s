import { useState } from "react";
import { useForm } from "react-hook-form";

interface VehicleFormData {
  name: string;
  brand: string;
  plateNumber: string;
  transmission: "MANUAL" | "AUTOMATIC";
  categoryId: string;
}

interface VehicleFormProps {
  onAddVehicle: (data: VehicleFormData) => Promise<void>;
}

const CATEGORIES = [
  { id: "7fdb7fdb-4a93-4c78-858b-32c6457aa15b", name: "Sedan" },
  { id: "38c39f36-bc42-4d60-b33e-63c31be26320", name: "MPV" },
  { id: "04cc14b0-6964-497a-b30f-57e37f5c26d6", name: "SUV" },
  { id: "239c63b2-a2e8-41cf-ad50-d0dd2fc44ed8", name: "Pickup" },
];

export default function VehicleForm({ onAddVehicle }: VehicleFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VehicleFormData>();

  const onSubmit = async (data: VehicleFormData) => {
    setIsSubmitting(true);
    try {
      await onAddVehicle(data);
      reset();
    } catch (error) {
      // Error ditangani di App.tsx
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit"
    >
      <h2 className="text-xl font-bold text-slate-800 mb-4">
        Tambah Kendaraan
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nama Kendaraan *
          </label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="Contoh: Avanza"
            {...register("name", { required: "Nama wajib diisi" })}
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Merek *
          </label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.brand ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="Contoh: Toyota"
            {...register("brand", { required: "Merek wajib diisi" })}
          />
          {errors.brand && (
            <p className="text-red-500 text-xs mt-1">{errors.brand.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nomor Plat *
          </label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.plateNumber ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="Contoh: B 1234 ABC"
            {...register("plateNumber", { required: "Plat wajib diisi" })}
          />
          {errors.plateNumber && (
            <p className="text-red-500 text-xs mt-1">
              {errors.plateNumber.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Transmisi *
          </label>
          <select
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.transmission ? "border-red-500" : "border-slate-300"
            }`}
            {...register("transmission", { required: "Transmisi wajib dipilih" })}
          >
            <option value="">-- Pilih --</option>
            <option value="MANUAL">MANUAL</option>
            <option value="AUTOMATIC">AUTOMATIC</option>
          </select>
          {errors.transmission && (
            <p className="text-red-500 text-xs mt-1">
              {errors.transmission.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Kategori *
          </label>
          <select
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.categoryId ? "border-red-500" : "border-slate-300"
            }`}
            {...register("categoryId", { required: "Kategori wajib dipilih" })}
          >
            <option value="">-- Pilih --</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p className="text-red-500 text-xs mt-1">
              {errors.categoryId.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-2.5 rounded-lg font-semibold transition-colors ${
            isSubmitting
              ? "bg-gray-400 text-gray-200 cursor-not-allowed"
              : "bg-slate-800 text-white hover:bg-slate-900"
          }`}
        >
          {isSubmitting ? "Menyimpan..." : "Tambah Kendaraan"}
        </button>
      </div>
    </form>
  );
}