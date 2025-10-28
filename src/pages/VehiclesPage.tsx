"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { VehicleForm } from "@/components/VehicleForm";

const VehiclesPage = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Cadastro de Veículos</h1>
        <p className="text-lg text-gray-700 mb-8">
          Preencha os dados para cadastrar um novo veículo no sistema.
        </p>
        <VehicleForm />
      </div>
    </DashboardLayout>
  );
};

export default VehiclesPage;