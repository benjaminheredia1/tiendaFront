import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Backend expects: rolId (number), vistaId (number), Accion (string)
export const RolAccionSchema = z.object({
  rolId: z.coerce.number().min(1, "Debe seleccionar un rol"),
  vistaId: z.coerce.number().min(1, "Debe seleccionar una vista"),
  Accion: z.string().min(1, "Debe ingresar una acción"),
});

export const RolAccionResolver = zodResolver(RolAccionSchema);
