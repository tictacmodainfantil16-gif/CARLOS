"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-4xl font-bold mb-4">Bem-vindo ao AutoGest Pro!</h1>
        <p className="text-xl text-gray-600">
          Use a barra lateral para navegar entre as funcionalidades.
        </p>
      </div>
      <MadeWithDyad />
    </DashboardLayout>
  );
};

export default Index;