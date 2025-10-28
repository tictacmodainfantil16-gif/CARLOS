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

const vehicleSchema = z.object({
  modelo: z.string().min(1, "O modelo é obrigatório."),
  placa: z.string().min(7, "A placa deve ter no mínimo 7 caracteres.").max(10, "A placa deve ter no máximo 10 caracteres."),
  ano: z.string().regex(/^\d{4}$/, "O ano deve ser um número de 4 dígitos."),
  quilometragem: z.string().regex(/^\d+$/, "A quilometragem deve ser um número."),
  status: z.enum(["Disponível", "Alugado", "Manutenção", "Indisponível"]),
});

type VehicleFormData = z.infer<typeof vehicleSchema>;

export function VehicleForm() {
  const form = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      modelo: "",
      placa: "",
      ano: "",
      quilometragem: "",
      status: "Disponível",
    },
  });

  const onSubmit = (data: VehicleFormData) => {
    console.log("Dados do veículo:", data);
    showSuccess("Veículo cadastrado com sucesso!");
    form.reset();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Cadastro de Veículo</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="modelo">Modelo</Label>
            <Input
              id="modelo"
              {...form.register("modelo")}
              className={form.formState.errors.modelo ? "border-destructive" : ""}
            />
            {form.formState.errors.modelo && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.modelo.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="placa">Placa</Label>
            <Input
              id="placa"
              {...form.register("placa")}
              className={form.formState.errors.placa ? "border-destructive" : ""}
            />
            {form.formState.errors.placa && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.placa.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="ano">Ano</Label>
            <Input
              id="ano"
              type="number"
              {...form.register("ano")}
              className={form.formState.errors.ano ? "border-destructive" : ""}
            />
            {form.formState.errors.ano && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.ano.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="quilometragem">Quilometragem</Label>
            <Input
              id="quilometragem"
              type="number"
              {...form.register("quilometragem")}
              className={form.formState.errors.quilometragem ? "border-destructive" : ""}
            />
            {form.formState.errors.quilometragem && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.quilometragem.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="status">Status</Label>
            <Select
              onValueChange={(value) => form.setValue("status", value as VehicleFormData["status"])}
              value={form.watch("status")}
            >
              <SelectTrigger className={form.formState.errors.status ? "border-destructive" : ""}>
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Disponível">Disponível</SelectItem>
                <SelectItem value="Alugado">Alugado</SelectItem>
                <SelectItem value="Manutenção">Manutenção</SelectItem>
                <SelectItem value="Indisponível">Indisponível</SelectItem>
              </SelectContent>
            </Select>
            {form.formState.errors.status && (
              <p className="text-destructive text-sm mt-1">{form.formState.errors.status.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full">
            Cadastrar Veículo
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}