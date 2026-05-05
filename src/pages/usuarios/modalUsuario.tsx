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

export default function UsuarioModal({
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
  const { data: roles, isLoading, isError } = useRolesStoreGet();

  if (isLoading) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Cargando roles...</DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }
  if (isError) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Error al cargar roles</DialogTitle>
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
              {isEditing ? "Editar usuario" : "Agregar usuario"}
            </DialogTitle>
            <DialogDescription>
              Completa los campos para {isEditing ? "editar el" : "agregar un nuevo"} usuario.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="nombre">
              Nombre
            </label>
            <Input id="nombre" {...register("nombre")} placeholder="Nombre completo" />
            {errors?.nombre && <p className="text-red-500 text-xs">{errors.nombre.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input id="email" type="email" {...register("email")} placeholder="correo@ejemplo.com" />
            {errors?.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="password">
              Contraseña
            </label>
            <Input id="password" type="password" {...register("password")} placeholder="••••••••" />
            {errors?.password && <p className="text-red-500 text-xs">{errors.password.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium" htmlFor="rolId">
              Rol
            </label>
            <select className="w-full border rounded-md p-2" {...register("rolId")}>
              <option value="">Selecciona un rol</option>
              {roles?.map((rol: any) => (
                <option key={rol.id} value={rol.id}>
                  {rol.nombre}
                </option>
              ))}
            </select>
            {errors?.rolId && <p className="text-red-500 text-xs">{errors.rolId.message}</p>}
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
