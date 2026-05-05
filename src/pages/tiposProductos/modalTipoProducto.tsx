import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TipoProductoModal({
  isOpen,
  onSave,
  onClose,
  register,
  handleSubmit,
  errors,
  isEditing,
}: {
  isOpen: boolean;
  onSave: (data: Record<string, unknown>) => void;
  onClose: () => void;
  register: any;
  handleSubmit: any;
  errors: any;
  isEditing: boolean;
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent showCloseButton>
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Editar tipo de producto" : "Agregar tipo de producto"}
            </DialogTitle>
            <DialogDescription>
              Completa los campos para {isEditing ? "editar el" : "agregar un nuevo"} tipo de producto.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="nombre">
              Nombre
            </label>
            <Input
              id="nombre"
              {...register("nombre")}
              placeholder="Nombre del tipo de producto"
            />
            {errors?.nombre && (
              <p className="text-red-500 text-xs">{errors.nombre.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="descripcion">
              Descripción
            </label>
            <Input
              id="descripcion"
              {...register("descripcion")}
              placeholder="Descripción"
            />
            {errors?.descripcion && (
              <p className="text-red-500 text-xs">{errors.descripcion.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="submit" className="w-full">
              Guardar
            </Button>
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="w-full mt-2"
                onClick={onClose}
              >
                Cancelar
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
