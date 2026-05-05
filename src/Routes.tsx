import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App.tsx";
import LoginPage from "./pages/login/page";
import ProductPage from "./pages/producto/page";
import TiposProductosPage from "./pages/tiposProductos/page";
import UsuariosPage from "./pages/usuarios/page";
import PedidosPage from "./pages/pedidos/page";
import RolesPage from "./pages/roles/page";
import VistasPage from "./pages/vistas/page";
import RolAccionesPage from "./pages/rolAcciones/page";

export default function Router() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/productos" element={<ProductPage />} />
          <Route path="/tipos-productos" element={<TiposProductosPage />} />
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/pedidos" element={<PedidosPage />} />
          <Route path="/roles" element={<RolesPage />} />
          <Route path="/vistas" element={<VistasPage />} />
          <Route path="/rol-acciones" element={<RolAccionesPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
