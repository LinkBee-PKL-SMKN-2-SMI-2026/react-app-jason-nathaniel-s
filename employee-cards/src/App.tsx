import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import VehicleList from "./pages/VehicleList";
import VehicleAdd from "./pages/VehicleAdd";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/vehicles" replace />} />
      <Route element={<MainLayout />}>
        <Route path="/vehicles" element={<VehicleList />} />
        <Route path="/vehicles/new" element={<VehicleAdd />} />
      </Route>
    </Routes>
  );
}