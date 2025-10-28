"use client";

import { DashboardLayout } from "@/components/DashboardLayout";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Bem-vindo ao AutoGest Pro!</h1>
        <p className="text-lg text-gray-700 mb-8">
          Use a navegação lateral para gerenciar veículos, condutores e proprietários.
        </p>
        {/* Você pode adicionar mais conteúdo aqui para a página inicial do dashboard */}
      </div>
    </DashboardLayout>
  );
};

export default Index;