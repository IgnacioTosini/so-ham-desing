"use client";

import { usePathname } from "next/navigation";
import { SmoothRouteLink } from "@/components/ui/SmoothRouteLink";
import {
    IoAddCircleOutline,
    IoAlbumsOutline,
    IoCubeOutline,
    IoGridOutline,
    IoHomeOutline,
    IoLogOutOutline,
    IoOpenOutline,
    IoSparklesOutline,
    IoPricetagOutline,
} from "react-icons/io5";

const navItems = [
    { href: "/admin", label: "General", icon: IoHomeOutline, match: (path: string) => path === "/admin" },
    { href: "/admin/categories", label: "Categorías", icon: IoGridOutline, match: (path: string) => path.startsWith("/admin/categories") },
    { href: "/admin/catalog-items", label: "Insumos", icon: IoCubeOutline, match: (path: string) => path.startsWith("/admin/catalog-items") },
    { href: "/admin/products", label: "Productos", icon: IoAlbumsOutline, match: (path: string) => path.startsWith("/admin/products") },
    { href: "/admin/accessory-types", label: "Tipos", icon: IoPricetagOutline, match: (path: string) => path.startsWith("/admin/accessory-types") },
    { href: "/admin/designs", label: "Diseños", icon: IoSparklesOutline, match: (path: string) => path.startsWith("/admin/designs") },
];

export default function AdminNavbar() {
    const pathname = usePathname();

    return (
        <header className="adminNavbar">
            <div className="adminNavbarInner">
                <SmoothRouteLink href="/admin" className="adminNavbarBrand" aria-label="Ir al inicio del panel">
                    <span className="adminNavbarMark">SH</span>
                    <span>
                        <span className="adminNavbarTitle">So Ham</span>
                        <span className="adminNavbarSubtitle">Admin</span>
                    </span>
                </SmoothRouteLink>

                <nav className="adminNavbarNav" aria-label="Navegación de administración">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = item.match(pathname);

                        return (
                            <SmoothRouteLink
                                key={item.href}
                                href={item.href}
                                className={`adminNavbarLink ${isActive ? "isActive" : ""}`}
                                aria-current={isActive ? "page" : undefined}
                            >
                                <Icon aria-hidden="true" />
                                <span>{item.label}</span>
                            </SmoothRouteLink>
                        );
                    })}
                </nav>

                <div className="adminNavbarActions">
                    <SmoothRouteLink href="/admin/catalog-items/new" className="adminNavbarIconButton" aria-label="Crear nuevo insumo" title="Nuevo insumo">
                        <IoAddCircleOutline aria-hidden="true" />
                    </SmoothRouteLink>
                    <SmoothRouteLink href="/" className="adminNavbarButton secondary">
                        <IoOpenOutline aria-hidden="true" />
                        <span>Ver sitio</span>
                    </SmoothRouteLink>
                    <form action="/api/admin/logout" method="post">
                        <button className="adminNavbarButton danger" type="submit">
                            <IoLogOutOutline aria-hidden="true" />
                            <span>Salir</span>
                        </button>
                    </form>
                </div>
            </div>
        </header>
    );
}
