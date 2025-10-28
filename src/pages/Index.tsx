"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold mb-4">Bem-vindo ao AutoGest Pro</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Seu sistema de gestão de frotas.
        </p>
        <div className="space-y-4">
          <Button asChild className="w-64">
            <Link to="/vehicles">Ir para Cadastro de Veículos</Link>
          </Button>
          <Button asChild className="w-64">
            <Link to="/drivers-owners">Ir para Cadastro de Condutores/Proprietários</Link>
          </Button>
          <Button asChild className="w-64">
            <Link to="/contracts">Ir para Contratos</Link>
          </Button>
        </div>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;