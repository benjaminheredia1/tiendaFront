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
import { useRolesStoreGet } from "@/stores/roles";
import { useVistasStoreGet } from "@/stores/vistas";

export default function RolAccionModal({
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
  const { data: roles, isLoading: loadingRoles } = useRolesStoreGet();
  const { data: vistas, isLoading: loadingVistas } = useVistasStoreGet();

  const isLoading = loadingRoles || loadingVistas;

  if (isLoading) {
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
              {isEditing ? "Editar rol-acción" : "Agregar rol-acción"}
            </DialogTitle>
            <DialogDescription>
              {isEditing ? "Edita la" : "Asocia un rol a una vista del sistema con una"} acción.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="rolId">
              Rol
            </label>
            <select className="w-full border rounded-md p-2" {...register("rolId")}>
              <option value="">Selecciona un rol</option>
              {roles?.map((r: any) => (
                <option key={r.id} value={r.id}>
                  {r.nombre}
                </option>
              ))}
            </select>
            {errors?.rolId && <p className="text-red-500 text-xs">{errors.rolId.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="vistaId">
              Vista
            </label>
            <select className="w-full border rounded-md p-2" {...register("vistaId")}>
              <option value="">Selecciona una vista</option>
              {vistas?.map((v: any) => (
                <option key={v.id} value={v.id}>
                  {v.nombre}
                </option>
              ))}
            </select>
            {errors?.vistaId && <p className="text-red-500 text-xs">{errors.vistaId.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="Accion">
              Acción
            </label>
            <Input id="Accion" {...register("Accion")} placeholder="ej: crear, leer, editar, eliminar" />
            {errors?.Accion && <p className="text-red-500 text-xs">{errors.Accion.message}</p>}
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
