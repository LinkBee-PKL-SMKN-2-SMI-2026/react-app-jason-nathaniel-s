import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 text-white fixed h-full">
        <div className="p-6">
          <h1 className="text-xl font-bold mb-8">Rent Car</h1>
          <nav className="space-y-2">
            <Link
              to="/vehicles"
              className="block px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
            >
              Katalog Kendaraan
            </Link>
            <Link
              to="/vehicles/new"
              className="block px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
            >
              Tambah Kendaraan
            </Link>
          </nav>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="ml-64 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}