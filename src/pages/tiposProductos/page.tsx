import Nav from "@/pages/components/nav";
import { Spinner } from "@/components/ui/spinner";
import {
  useTiposProductosStoreGet,
  useTiposProductosStorePost,
  useTiposProductosStorePut,
  useTiposProductosStoreDelete,
} from "@/stores/tipos";
import {
  Table, TableBody, TableCaption, TableCell,
  TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/search-bar";
import { useSearch } from "@/hooks/useSearch";
import TipoProductoModal from "./modalTipoProducto";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { TipoProductoResolver } from "./tipoProducto.dto";

export default function TiposProductosPage() {
  const { data, isLoading, isError } = useTiposProductosStoreGet();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const { searchTerm, setSearchTerm, filteredData } = useSearch(data, ["nombre", "descripcion"]);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({ resolver: TipoProductoResolver });
  const mutationPost = useTiposProductosStorePost();
  const mutationPut = useTiposProductosStorePut();
  const mutationDelete = useTiposProductosStoreDelete();

  const handleAgregar = () => { setEditingId(null); reset({ nombre: "", descripcion: "" }); setIsModalOpen(true); };
  const handleEditar = (tipo: any) => { setEditingId(tipo.id); setValue("nombre", tipo.nombre); setValue("descripcion", tipo.descripcion || ""); setIsModalOpen(true); };
  const handleEliminar = (id: number) => { if (confirm("¿Estás seguro de que deseas eliminar este tipo de producto?")) mutationDelete.mutate(id); };
  const onSaveData = (formData: Record<string, unknown>) => { if (editingId) { mutationPut.mutate({ id: editingId, data: formData }); } else { mutationPost.mutate(formData); } setIsModalOpen(false); reset(); };
  const onCloseModal = () => { reset(); setIsModalOpen(false); };

  if (isLoading) return <Nav><div className="w-full flex justify-center "><Spinner className="size-10" /></div></Nav>;
  if (isError) return <Nav>Error loading product types.</Nav>;

  return (
    <Nav>
      <TipoProductoModal isOpen={isModalOpen} onClose={onCloseModal} onSave={onSaveData} handleSubmit={handleSubmit} register={register} errors={errors} isEditing={!!editingId} />
      <div className="flex justify-between items-center p-6">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar tipos de productos..." />
        <button onClick={handleAgregar} className="text-white bg-green-500 w-1/4 rounded-md p-2">Agregar nuevo tipo</button>
      </div>
      <Table>
        <TableCaption>Tipos de Productos.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Id</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((tipo: any) => (
            <TableRow key={tipo.id}>
              <TableCell className="font-medium">{tipo.id}</TableCell>
              <TableCell>{tipo.nombre}</TableCell>
              <TableCell>{tipo.descripcion}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditar(tipo)}>Editar</Button>
                <Button variant="destructive" size="sm" onClick={() => handleEliminar(tipo.id)}>Eliminar</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Nav>
  );
}
