import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarProvider,
} from "@/components/ui/sidebar";

const links = [
  { href: "/", label: "Home" },
  { href: "/productos", label: "Productos" },
  { href: "/tipos-productos", label: "Tipos de productos" },
  { href: "/usuarios", label: "Usuarios" },
  { href: "/pedidos", label: "Pedidos" },
  { href: "/roles", label: "Roles" },
  { href: "/vistas", label: "Vistas" },
  { href: "/rol-acciones", label: "Rol Acciones" },
];

export default function Nav({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full flex">
      <div className="w-1/4">
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader></SidebarHeader>
            <SidebarContent>
              {links.map((link) => (
                <SidebarGroup key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </SidebarGroup>
              ))}
            </SidebarContent>
            <SidebarFooter></SidebarFooter>
          </Sidebar>
        </SidebarProvider>
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
}
