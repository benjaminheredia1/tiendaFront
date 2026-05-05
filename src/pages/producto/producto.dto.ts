import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const ProductoSchema = z.object({
  nombre: z.string().min(4, "El nombre debe ser minimo de 4 caracteres"),
  descripcion: z
    .string()
    .min(4, "La descripcion debe ser minima de 4 caracteres"),
  precio: z.coerce.number().min(0, "El precio debe ser un numero positivo"),
  stock: z.coerce.number().min(0, "El stock debe ser minimo de 0"),
  tipoProductoId: z.coerce.number().min(1, "Debe seleccionar un tipo de producto"),
});

export const ProductoResolver = zodResolver(ProductoSchema);
