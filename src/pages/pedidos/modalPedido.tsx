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
import { useUserStoreGet } from "@/stores/user";

export default function PedidoModal({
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
  const { data: usuarios, isLoading: loadingUsers } = useUserStoreGet();

  if (loadingUsers) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Cargando datos...</DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent showCloseButton>
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Editar pedido" : "Agregar pedido"}
            </DialogTitle>
            <DialogDescription>
              Completa los campos para {isEditing ? "editar el" : "agregar un nuevo"} pedido.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="usuarioId">
              Usuario
            </label>
            <select className="w-full border rounded-md p-2" {...register("usuarioId")}>
              <option value="">Selecciona un usuario</option>
              {usuarios?.map((u: any) => (
                <option key={u.id} value={u.id}>
                  {u.nombre ?? u.email}
                </option>
              ))}
            </select>
            {errors?.usuarioId && <p className="text-red-500 text-xs">{errors.usuarioId.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="cantidad">
              Cantidad
            </label>
            <Input id="cantidad" type="number" min={1} {...register("cantidad")} placeholder="1" />
            {errors?.cantidad && <p className="text-red-500 text-xs">{errors.cantidad.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="precio">
              Precio
            </label>
            <Input id="precio" type="number" step="0.01" {...register("precio")} placeholder="0.00" />
            {errors?.precio && <p className="text-red-500 text-xs">{errors.precio.message}</p>}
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
