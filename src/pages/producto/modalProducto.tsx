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
import { useTiposProductosStoreGet } from "@/stores/tipos";

export default function ProductoModal({
  isOpen,
  onSave,
  onClose,
  register,
  handleSubmit,
  isEditing,
}: {
  isOpen: boolean;
  onSave: (data: Record<string, unknown>) => void;
  onClose: () => void;
  register: any;
  handleSubmit: any;
  isEditing: boolean;
}) {
  const { data, isLoading, isError } = useTiposProductosStoreGet();
  if (isLoading) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Cargando tipos de productos...</DialogTitle>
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
            <DialogTitle>Error al cargar tipos de productos</DialogTitle>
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
              {isEditing ? "Editar producto" : "Agregar producto"}
            </DialogTitle>
            <DialogDescription>
              Completa los campos para {isEditing ? "editar el" : "agregar un nuevo"} producto.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="nombre">
              Nombre
            </label>
            <Input
              id="nombre"
              {...register("nombre")}
              placeholder="Nombre del producto"
            />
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
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="precio">
              Precio
            </label>
            <Input
              id="precio"
              type="number"
              step="0.01"
              {...register("precio")}
              placeholder="Precio"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="stock">
              Stock
            </label>
            <Input
              id="stock"
              type="number"
              {...register("stock")}
              placeholder="Stock"
            />
          </div>

          <div className="space-y-2">
            <label
              className="block text-sm font-medium"
              htmlFor="tipoProductoId"
            >
              Tipo de producto
            </label>
            <select
              className="w-full border rounded-md p-2"
              {...register("tipoProductoId")}
            >
              <option value="">Selecciona un tipo de producto</option>
              {data?.map((tipo: any) => (
                <option key={tipo.id} value={tipo.id}>
                  {tipo.nombre}
                </option>
              ))}
            </select>
          </div>

          <DialogFooter>
            <Button type="submit" className="w-full ">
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
