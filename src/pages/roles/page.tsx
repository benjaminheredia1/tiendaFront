import Nav from "@/pages/components/nav";
import {
  useRolesStoreGet,
  useRolesStorePost,
  useRolesStorePut,
  useRolesStoreDelete,
} from "@/stores/roles";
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
import { RolResolver } from "./rol.dto";
import RolModal from "./modalRol";

export default function RolesPage() {
  const { data, isLoading, isError } = useRolesStoreGet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { searchTerm, setSearchTerm, filteredData } = useSearch(data, [
    "nombre",
    "descripcion",
  ]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({ resolver: RolResolver });

  const mutationPost = useRolesStorePost();
  const mutationPut = useRolesStorePut();
  const mutationDelete = useRolesStoreDelete();

  const handleAgregar = () => {
    setEditingId(null);
    reset({ nombre: "", descripcion: "" });
    setIsModalOpen(true);
  };

  const handleEditar = (rol: any) => {
    setEditingId(rol.id);
    setValue("nombre", rol.nombre);
    setValue("descripcion", rol.descripcion || "");
    setIsModalOpen(true);
  };

  const handleEliminar = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este rol?")) {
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
    return <Nav>Error al cargar roles.</Nav>;
  }

  return (
    <Nav>
      <RolModal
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
          placeholder="Buscar roles..."
        />
        <button
          onClick={handleAgregar}
          className="text-white bg-green-500 w-1/4 rounded-md p-2"
        >
          Agregar nuevo rol
        </button>
      </div>
      <Table>
        <TableCaption>Roles.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Id</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((rol: any) => (
            <TableRow key={rol.id}>
              <TableCell className="font-medium">{rol.id}</TableCell>
              <TableCell>{rol.nombre}</TableCell>
              <TableCell>{rol.descripcion}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditar(rol)}>
                  Editar
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleEliminar(rol.id)}>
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
