"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Bem-vindo ao AutoGest Pro!</h1>
        <p className="text-lg text-gray-700 mb-8">
          Use a barra lateral para navegar entre as diferentes seções do sistema.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Visão Geral</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Acompanhe o status geral da sua frota e operações.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Próximos Vencimentos</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Fique atento a licenciamentos, manutenções e contratos.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Atividade Recente</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Veja os últimos cadastros e atualizações no sistema.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;