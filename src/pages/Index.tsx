"use client";

import { DashboardLayout } from "@/components/DashboardLayout";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto py-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Bem-vindo ao AutoGest Pro!</h1>
        <p className="text-xl text-gray-600">
          Use o menu lateral para navegar entre as funcionalidades do sistema.
        </p>
      </div>
    </DashboardLayout>
  );
};

export default Index;