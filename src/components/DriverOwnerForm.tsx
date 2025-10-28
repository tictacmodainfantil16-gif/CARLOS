"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { showSuccess, showError } from "@/utils/toast";

const driverOwnerSchema = z.object({
  nome: z.string().min(1, "O nome é obrigatório."),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "CPF inválido. Use o formato XXX.XXX.XXX-XX"),
  cnh: z.string().optional(),
  telefone: z.string().min(10, "O telefone deve ter no mínimo 10 dígitos."),
  email: z.string().email("E-mail inválido."),
  tipo: z.enum(["Condutor", "Proprietário", "Ambos"]),
});

type DriverOwnerFormData = z.infer<typeof driverOwnerSchema>;

export function DriverOwnerForm() {
  const form = useForm<DriverOwnerFormData>({
    resolver: zodResolver(driverOwnerSchema),
    defaultValues: {
      nome: "",
      cpf: "",
      cnh: "",
      telefone: "",
      email: "",
      tipo: "Condutor",
    },
  });

  const onSubmit = (data: DriverOwnerFormData) => {
    console.log("Dados do Condutor/Proprietário:", data);
    showSuccess("Condutor/Proprietário cadastrado com sucesso!");
    form.reset();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Cadastro de Condutor/Proprietário</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="nome">Nome Completo</Label>
            <Input
              id="nome"
              {...form.register("nome")}
              className={form.formState.errors.nome ? "border-destructive" : ""}
            />
            {form.formState.errors.nome && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.nome.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="cpf">CPF</Label>
            <Input
              id="cpf"
              {...form.register("cpf")}
              placeholder="XXX.XXX.XXX-XX"
              className={form.formState.errors.cpf ? "border-destructive" : ""}
            />
            {form.formState.errors.cpf && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.cpf.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="cnh">CNH (Opcional)</Label>
            <Input
              id="cnh"
              {...form.register("cnh")}
              className={form.formState.errors.cnh ? "border-destructive" : ""}
            />
            {form.formState.errors.cnh && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.cnh.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="telefone">Telefone</Label>
            <Input
              id="telefone"
              {...form.register("telefone")}
              className={form.formState.errors.telefone ? "border-destructive" : ""}
            />
            {form.formState.errors.telefone && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.telefone.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              {...form.register("email")}
              className={form.formState.errors.email ? "border-destructive" : ""}
            />
            {form.formState.errors.email && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="tipo">Tipo</Label>
            <Select
              onValueChange={(value) => form.setValue("tipo", value as DriverOwnerFormData["tipo"])}
              value={form.watch("tipo")}
            >
              <SelectTrigger className={form.formState.errors.tipo ? "border-destructive" : ""}>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Condutor">Condutor</SelectItem>
                <SelectItem value="Proprietário">Proprietário</SelectItem>
                <SelectItem value="Ambos">Ambos</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.tipo && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.tipo.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full">
            Cadastrar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}