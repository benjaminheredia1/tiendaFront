import Nav from "@/pages/components/nav";
import { useVistasStoreGet, useVistasStorePost, useVistasStorePut, useVistasStoreDelete } from "@/stores/vistas";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/search-bar";
import { useSearch } from "@/hooks/useSearch";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { VistaResolver } from "./vista.dto";
import VistaModal from "./modalVista";

export default function VistasPage() {
  const { data, isLoading, isError } = useVistasStoreGet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const { searchTerm, setSearchTerm, filteredData } = useSearch(data, ["nombre"]);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({ resolver: VistaResolver });
  const mutationPost = useVistasStorePost();
  const mutationPut = useVistasStorePut();
  const mutationDelete = useVistasStoreDelete();

  const handleAgregar = () => { setEditingId(null); reset({ nombre: "" }); setIsModalOpen(true); };
  const handleEditar = (vista: any) => { setEditingId(vista.id); setValue("nombre", vista.nombre); setIsModalOpen(true); };
  const handleEliminar = (id: number) => { if (confirm("¿Estás seguro de que deseas eliminar esta vista?")) mutationDelete.mutate(id); };
  function onSaveData(e: Record<string, unknown>) { if (editingId) { mutationPut.mutate({ id: editingId, data: e }); } else { mutationPost.mutate(e); } reset(); setIsModalOpen(false); }
  function onCloseModal() { reset(); setIsModalOpen(false); }

  if (isLoading) return <Nav><div className="w-full flex justify-center"><Spinner className="size-10" /></div></Nav>;
  if (isError) return <Nav>Error al cargar vistas.</Nav>;

  return (
    <Nav>
      <VistaModal isOpen={isModalOpen} onClose={onCloseModal} onSave={onSaveData} handleSubmit={handleSubmit} register={register} errors={errors} isEditing={!!editingId} />
      <div className="flex justify-between items-center p-6">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar vistas..." />
        <button onClick={handleAgregar} className="text-white bg-green-500 w-1/4 rounded-md p-2">Agregar nueva vista</button>
      </div>
      <Table>
        <TableCaption>Vistas.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Id</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((vista: any) => (
            <TableRow key={vista.id}>
              <TableCell className="font-medium">{vista.id}</TableCell>
              <TableCell>{vista.nombre}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditar(vista)}>Editar</Button>
                <Button variant="destructive" size="sm" onClick={() => handleEliminar(vista.id)}>Eliminar</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Nav>
  );
}
