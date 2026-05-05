import Nav from "@/pages/components/nav";
import { useRolAccionesStoreGet, useRolAccionesStorePost, useRolAccionesStorePut, useRolAccionesStoreDelete } from "@/stores/rolAcciones";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/search-bar";
import { useSearch } from "@/hooks/useSearch";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { RolAccionResolver } from "./rolAccion.dto";
import RolAccionModal from "./modalRolAccion";

export default function RolAccionesPage() {
  const { data, isLoading, isError } = useRolAccionesStoreGet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const { searchTerm, setSearchTerm, filteredData } = useSearch(data, ["rolId", "vistaId", "Accion"]);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({ resolver: RolAccionResolver });
  const mutationPost = useRolAccionesStorePost();
  const mutationPut = useRolAccionesStorePut();
  const mutationDelete = useRolAccionesStoreDelete();

  const handleAgregar = () => { setEditingId(null); reset({ rolId: "", vistaId: "", Accion: "" }); setIsModalOpen(true); };
  const handleEditar = (ra: any) => { setEditingId(ra.id); setValue("rolId", ra.rolId); setValue("vistaId", ra.vistaId); setValue("Accion", ra.Accion || ""); setIsModalOpen(true); };
  const handleEliminar = (id: number) => { if (confirm("¿Estás seguro de que deseas eliminar esta rol-acción?")) mutationDelete.mutate(id); };
  function onSaveData(e: Record<string, unknown>) { if (editingId) { mutationPut.mutate({ id: editingId, data: e }); } else { mutationPost.mutate(e); } reset(); setIsModalOpen(false); }
  function onCloseModal() { reset(); setIsModalOpen(false); }

  if (isLoading) return <Nav><div className="w-full flex justify-center"><Spinner className="size-10" /></div></Nav>;
  if (isError) return <Nav>Error al cargar rol-acciones.</Nav>;

  return (
    <Nav>
      <RolAccionModal isOpen={isModalOpen} onClose={onCloseModal} onSave={onSaveData} handleSubmit={handleSubmit} register={register} errors={errors} isEditing={!!editingId} />
      <div className="flex justify-between items-center p-6">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar rol-acciones..." />
        <button onClick={handleAgregar} className="text-white bg-green-500 w-1/4 rounded-md p-2">Agregar rol-acción</button>
      </div>
      <Table>
        <TableCaption>Rol Acciones.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Id</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead>Vista</TableHead>
            <TableHead>Acción</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((ra: any) => (
            <TableRow key={ra.id}>
              <TableCell className="font-medium">{ra.id}</TableCell>
              <TableCell>{ra.rol?.nombre ?? ra.rolId}</TableCell>
              <TableCell>{ra.vista?.nombre ?? ra.vistaId}</TableCell>
              <TableCell>{ra.Accion}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditar(ra)}>Editar</Button>
                <Button variant="destructive" size="sm" onClick={() => handleEliminar(ra.id)}>Eliminar</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Nav>
  );
}
