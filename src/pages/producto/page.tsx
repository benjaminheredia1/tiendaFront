import Nav from "@/pages/components/nav";
import {
  useProductStoreGet,
  useProductStorePost,
  useProductStorePut,
  useProductStoreDelete,
} from "@/stores/producto";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/search-bar";
import { useSearch } from "@/hooks/useSearch";
import ProductoModal from "./modalProducto";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ProductoResolver } from "./producto.dto";

export default function ProductoPage() {
  const { data, isLoading, isError } = useProductStoreGet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { searchTerm, setSearchTerm, filteredData } = useSearch(data, [
    "nombre",
    "descripcion",
    "precio",
    "stock",
  ]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: ProductoResolver,
  });

  const mutationPost = useProductStorePost();
  const mutationPut = useProductStorePut();
  const mutationDelete = useProductStoreDelete();

  const handleAgregar = () => {
    setEditingId(null);
    reset({ nombre: "", descripcion: "", precio: 0, stock: 0, tipoProductoId: "" });
    setIsModalOpen(true);
  };

  const handleEditar = (product: any) => {
    setEditingId(product.id);
    setValue("nombre", product.nombre);
    setValue("descripcion", product.descripcion || "");
    setValue("precio", product.precio);
    setValue("stock", product.stock);
    setValue("tipoProductoId", product.tipoProductoId);
    setIsModalOpen(true);
  };

  const handleEliminar = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este producto?")) {
      mutationDelete.mutate(id);
    }
  };

  function onSaveData(e: Record<string, unknown>) {
    if (editingId) {
      mutationPut.mutate({ id: editingId, data: e });
    } else {
      mutationPost.mutate(e);
    }
    reset();
    setIsModalOpen(false);
  }

  function onCloseModal() {
    reset();
    setIsModalOpen(false);
  }

  if (isLoading) {
    return (
      <Nav>
        <div className="w-full flex justify-center ">
          <Spinner className="size-10" />
        </div>
      </Nav>
    );
  }
  if (isError) {
    return <Nav>Error loading products.</Nav>;
  }

  return (
    <Nav>
      <ProductoModal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        onSave={onSaveData}
        handleSubmit={handleSubmit}
        register={register}
        isEditing={!!editingId}
      />
      <div className="flex justify-between items-center p-6">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar productos..."
        />
        <button
          onClick={handleAgregar}
          className="text-white bg-green-500 w-1/4 rounded-md p-2"
        >
          Agregar nuevo producto
        </button>
      </div>
      <Table>
        <TableCaption>Productos.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Id</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Tipo producto</TableHead>
            <TableHead>Descripcion</TableHead>
            <TableHead className="text-right">Precio</TableHead>
            <TableHead className="text-right">Stock</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((product: any) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">{product.id}</TableCell>
              <TableCell>{product.nombre}</TableCell>
              <TableCell>{product.tipoProductoId}</TableCell>
              <TableCell>{product.descripcion}</TableCell>
              <TableCell className="text-right">${product.precio}</TableCell>
              <TableCell className="text-right">{product.stock}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditar(product)}>
                  Editar
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleEliminar(product.id)}>
                  Eliminar
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Nav>
  );
}
