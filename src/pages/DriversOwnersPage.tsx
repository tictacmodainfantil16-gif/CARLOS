"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { DriverOwnerForm } from "@/components/DriverOwnerForm";

const DriversOwnersPage = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Cadastro de Condutores e Proprietários</h1>
        <p className="text-lg text-gray-700 mb-8">
          Preencha os dados para cadastrar um novo condutor ou proprietário no sistema.
        </p>
        <DriverOwnerForm />
      </div>
    </DashboardLayout>
  );
};

export default DriversOwnersPage;