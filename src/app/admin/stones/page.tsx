import type { Metadata } from "next";
import { getStones } from "@/actions/stone.action";
import { requireAdminSession } from "@/lib/adminAuth";
import StoneCard from "../../../components/stoneCard/StoneCard";
import { SmoothRouteLink } from "@/components/ui/SmoothRouteLink";
import { AdminSearchableGrid } from "@/components/ui/pagination/AdminSearchableGrid";
import "./_adminStonePage.scss";

export const metadata: Metadata = {
    title: "Admin piedras",
    description: "Listado y gestión de piedras en el panel de administración.",
    robots: {
        index: false,
        follow: false,
    },
};

export default async function AdminStonesPage() {
    await requireAdminSession();
    const stones = await getStones();

    return (
        <div className="adminStonesPage">
            <div className="adminStonesPageContainer" data-pagination-scroll-target>
                <div className="adminPageHeader">
                    <div>
                        <span className="adminEyebrow">{stones.length} piedras cargadas</span>
                        <h1>Piedras</h1>
                        <p>Gestiona el catálogo de piedras disponible en la tienda y el simulador.</p>
                    </div>
                    <SmoothRouteLink href="/admin/stones/new" className="adminPrimaryAction">Nueva piedra</SmoothRouteLink>
                </div>

                {stones.length === 0 ? (
                    <p>No hay piedras disponibles. Agrega una nueva piedra para comenzar.</p>
                ) : (
                    <AdminSearchableGrid
                        className="stoneListContainer"
                        itemLabel="piedras"
                        placeholder="Buscar piedra por nombre..."
                        emptyMessage="No hay piedras que coincidan con la búsqueda."
                        entries={stones.map((stone) => ({
                            id: stone.id,
                            name: stone.name,
                            content: <StoneCard stone={stone} />,
                        }))}
                    />
                )}
            </div>
        </div>
    );
}
