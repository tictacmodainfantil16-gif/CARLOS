"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { VehicleForm } from "@/components/VehicleForm";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Dashboard Principal</h1>
        <p className="text-lg text-gray-700 mb-8">
          Bem-vindo ao AutoGest Pro! Use a navegação lateral para acessar as funcionalidades do sistema.
        </p>
        <VehicleForm />
      </div>
    </DashboardLayout>
  );
};

export default Index;