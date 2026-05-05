import Nav from "@/pages/components/nav";
import {
  usePedidosStoreGet,
  usePedidosStorePost,
  usePedidosStorePut,
  usePedidosStoreDelete,
} from "@/stores/pedidos";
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
import { useState } from "react";
import { useForm } from "react-hook-form";
import { PedidoResolver } from "./pedido.dto";
import PedidoModal from "./modalPedido";

export default function PedidosPage() {
  const { data, isLoading, isError } = usePedidosStoreGet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { searchTerm, setSearchTerm, filteredData } = useSearch(data, [
    "usuarioId",
    "cantidad",
    "precio",
  ]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({ resolver: PedidoResolver });

  const mutationPost = usePedidosStorePost();
  const mutationPut = usePedidosStorePut();
  const mutationDelete = usePedidosStoreDelete();

  const handleAgregar = () => {
    setEditingId(null);
    reset({ usuarioId: "", cantidad: 1, precio: 0 });
    setIsModalOpen(true);
  };

  const handleEditar = (pedido: any) => {
    setEditingId(pedido.id);
    setValue("usuarioId", pedido.usuarioId);
    setValue("cantidad", pedido.cantidad);
    setValue("precio", pedido.precio);
    setIsModalOpen(true);
  };

  const handleEliminar = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este pedido?")) {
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
        <div className="w-full flex justify-center">
          <Spinner className="size-10" />
        </div>
      </Nav>
    );
  }
  if (isError) {
    return <Nav>Error al cargar pedidos.</Nav>;
  }

  return (
    <Nav>
      <PedidoModal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        onSave={onSaveData}
        handleSubmit={handleSubmit}
        register={register}
        errors={errors}
        isEditing={!!editingId}
      />
      <div className="flex justify-between items-center p-6">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar pedidos..."
        />
        <button
          onClick={handleAgregar}
          className="text-white bg-green-500 w-1/4 rounded-md p-2"
        >
          Agregar nuevo pedido
        </button>
      </div>
      <Table>
        <TableCaption>Pedidos.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Id</TableHead>
            <TableHead>Usuario</TableHead>
            <TableHead>Cantidad</TableHead>
            <TableHead className="text-right">Precio</TableHead>
            <TableHead className="text-right">Fecha</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((pedido: any) => (
            <TableRow key={pedido.id}>
              <TableCell className="font-medium">{pedido.id}</TableCell>
              <TableCell>{pedido.usuario?.nombre ?? pedido.usuarioId}</TableCell>
              <TableCell>{pedido.cantidad}</TableCell>
              <TableCell className="text-right">${pedido.precio}</TableCell>
              <TableCell className="text-right">
                {new Date(pedido.fecha).toLocaleDateString()}
              </TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditar(pedido)}>
                  Editar
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleEliminar(pedido.id)}>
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
