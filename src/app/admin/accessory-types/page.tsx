import type { Metadata } from "next";
import { getAccessoryCategories } from "@/actions/accessoryCategory.action";
import { requireAdminSession } from "@/lib/adminAuth";
import AccessoryTypesManager from "@/components/accessoryCategoryAdmin/AccessoryTypesManager";
import "../_admin.scss";

export const metadata: Metadata = {
    title: "Tipos de accesorios | Admin",
    description: "Crear y administrar los tipos de accesorios de la tienda.",
    robots: { index: false, follow: false },
};

export default async function AccessoryTypesAdminPage() {
    await requireAdminSession();
    const types = await getAccessoryCategories();

    return (
        <div className="adminStonesPage">
            <div className="adminStonesPageContainer">
                <div className="adminHeader">
                    <span className="adminEyebrow">Catálogo de productos</span>
                    <h1>Tipos de accesorios</h1>
                    <p>Define los tipos que estarán disponibles al crear y clasificar productos.</p>
                </div>
                <AccessoryTypesManager types={types} />
            </div>
        </div>
    );
}
