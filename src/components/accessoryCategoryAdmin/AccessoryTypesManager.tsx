"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { createAccessoryCategory, deleteAccessoryCategory, updateAccessoryCategory } from "@/actions/accessoryCategory.action";
import "./_accessoryTypesManager.scss";

interface AccessoryTypeRow {
    id: string;
    name: string;
    isActive: boolean;
    _count: { products: number };
}

export default function AccessoryTypesManager({ types }: { types: AccessoryTypeRow[] }) {
    const router = useRouter();
    const [newName, setNewName] = useState("");
    const [names, setNames] = useState<Record<string, string>>({});
    const [activeStates, setActiveStates] = useState<Record<string, boolean>>({});
    const [busyId, setBusyId] = useState<string | null>(null);

    const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (busyId) return;
        setBusyId("new");
        try {
            await createAccessoryCategory(newName);
            setNewName("");
            toast.success("Tipo de accesorio creado.");
            router.refresh();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "No se pudo crear el tipo.");
        } finally {
            setBusyId(null);
        }
    };

    const handleUpdate = async (type: AccessoryTypeRow) => {
        if (busyId) return;
        setBusyId(type.id);
        try {
            await updateAccessoryCategory(
                type.id,
                names[type.id] ?? type.name,
                activeStates[type.id] ?? type.isActive
            );
            toast.success("Tipo de accesorio actualizado.");
            router.refresh();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "No se pudo actualizar el tipo.");
        } finally {
            setBusyId(null);
        }
    };

    const handleDelete = async (type: AccessoryTypeRow) => {
        if (busyId || !confirm(`¿Eliminar el tipo "${type.name}"?`)) return;
        setBusyId(type.id);
        try {
            await deleteAccessoryCategory(type.id);
            toast.success("Tipo de accesorio eliminado.");
            router.refresh();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "No se pudo eliminar el tipo.");
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="accessoryTypesManager">
            <form className="accessoryTypeCreate" onSubmit={handleCreate}>
                <label htmlFor="new-accessory-type">Nuevo tipo de accesorio</label>
                <div>
                    <input
                        id="new-accessory-type"
                        value={newName}
                        onChange={(event) => setNewName(event.target.value)}
                        placeholder="Ej: Aros, Anillos, Tobilleras"
                        maxLength={40}
                        required
                    />
                    <button type="submit" disabled={busyId !== null}>
                        {busyId === "new" ? "Agregando…" : "Agregar tipo"}
                    </button>
                </div>
            </form>

            <div className="accessoryTypeList">
                {types.length ? types.map((type) => (
                    <article className="accessoryTypeRow" key={type.id}>
                        <div className="accessoryTypeFields">
                            <label>
                                <span>Nombre</span>
                                <input
                                    value={names[type.id] ?? type.name}
                                    onChange={(event) => setNames((current) => ({ ...current, [type.id]: event.target.value }))}
                                    maxLength={40}
                                />
                            </label>
                            <label className="accessoryTypeActive">
                                <input
                                    type="checkbox"
                                    checked={activeStates[type.id] ?? type.isActive}
                                    onChange={(event) => setActiveStates((current) => ({ ...current, [type.id]: event.target.checked }))}
                                />
                                Visible al crear productos
                            </label>
                            <span className="accessoryTypeCount">{type._count.products} productos</span>
                        </div>
                        <div className="accessoryTypeActions">
                            <button type="button" onClick={() => handleUpdate(type)} disabled={busyId !== null}>
                                {busyId === type.id ? "Guardando…" : "Guardar"}
                            </button>
                            <button type="button" className="danger" onClick={() => handleDelete(type)} disabled={busyId !== null}>
                                Eliminar
                            </button>
                        </div>
                    </article>
                )) : <p className="accessoryTypesEmpty">Todavía no hay tipos de accesorio.</p>}
            </div>
        </div>
    );
}
