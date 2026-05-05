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

export default function VistaModal({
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
              {isEditing ? "Editar vista" : "Agregar vista"}
            </DialogTitle>
            <DialogDescription>
              Completa los campos para {isEditing ? "editar la" : "agregar una nueva"} vista.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="nombre">
              Nombre
            </label>
            <Input id="nombre" {...register("nombre")} placeholder="Nombre de la vista" />
            {errors?.nombre && <p className="text-red-500 text-xs">{errors.nombre.message}</p>}
          </div>

          <DialogFooter>
            <Button type="submit" className="w-full">
              Guardar
            </Button>
            <DialogClose asChild>
              <Button type="button" variant="outline" className="w-full mt-2" onClick={onClose}>
                Cancelar
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
