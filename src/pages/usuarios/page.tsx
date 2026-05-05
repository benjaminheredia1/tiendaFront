import Nav from "@/pages/components/nav";
import {
  useUserStoreGet,
  useUserStorePost,
  useUserStorePut,
  useUserStoreDelete,
} from "@/stores/user";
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
import { UsuarioResolver } from "./usuario.dto";
import UsuarioModal from "./modalUsuario";

export default function UsuariosPage() {
  const { data, isLoading, isError } = useUserStoreGet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { searchTerm, setSearchTerm, filteredData } = useSearch(data, [
    "nombre",
    "email",
    "rolId",
  ]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({ resolver: UsuarioResolver });

  const mutationPost = useUserStorePost();
  const mutationPut = useUserStorePut();
  const mutationDelete = useUserStoreDelete();

  const handleAgregar = () => {
    setEditingId(null);
    reset({ nombre: "", email: "", password: "", rolId: "" });
    setIsModalOpen(true);
  };

  const handleEditar = (user: any) => {
    setEditingId(user.id);
    setValue("nombre", user.nombre);
    setValue("email", user.email);
    setValue("password", "");
    setValue("rolId", user.rolId || "");
    setIsModalOpen(true);
  };

  const handleEliminar = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este usuario?")) {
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
    return <Nav>Error al cargar usuarios.</Nav>;
  }

  return (
    <Nav>
      <UsuarioModal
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
          placeholder="Buscar usuarios..."
        />
        <button
          onClick={handleAgregar}
          className="text-white bg-green-500 w-1/4 rounded-md p-2"
        >
          Agregar nuevo usuario
        </button>
      </div>
      <Table>
        <TableCaption>Usuarios.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Id</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((user: any) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.id}</TableCell>
              <TableCell>{user.nombre}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.rolId}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditar(user)}>
                  Editar
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleEliminar(user.id)}>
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
