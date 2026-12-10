"use client";

import { useMemo, useState } from "react";
import { SmoothRouteLink } from "@/components/ui/SmoothRouteLink";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "@/components/ui/pagination/Pagination";
import CatalogItemCard, { type CatalogItemCardData } from "./CatalogItemCard";
import "./_catalogAdmin.scss";

interface CategoryOption {
    id: string;
    name: string;
}

interface CatalogItemsBrowserProps {
    categories: CategoryOption[];
    items: CatalogItemCardData[];
    initialCategoryId?: string;
}

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");

export default function CatalogItemsBrowser({
    categories,
    items,
    initialCategoryId,
}: CatalogItemsBrowserProps) {
    const [selectedCategoryId, setSelectedCategoryId] = useState(
        categories.some((category) => category.id === initialCategoryId) ? initialCategoryId : undefined
    );
    const [query, setQuery] = useState("");

    const filteredItems = useMemo(
        () => items.filter((item) => {
            const matchesCategory = !selectedCategoryId || item.categoryId === selectedCategoryId;
            const matchesName = !query.trim() || normalize(item.name).includes(normalize(query.trim()));
            return matchesCategory && matchesName;
        }),
        [items, selectedCategoryId, query]
    );
    const { currentPage, pageCount, pageItems, setCurrentPage, totalItems } = usePagination(filteredItems, 12);

    const selectCategory = (categoryId?: string) => {
        setSelectedCategoryId(categoryId);

        const url = new URL(window.location.href);
        if (categoryId) url.searchParams.set("category", categoryId);
        else url.searchParams.delete("category");
        window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}`);
    };

    return (
        <>
            <div className="adminPageHeader">
                <div>
                    <span className="adminEyebrow">{filteredItems.length} insumos</span>
                    <h1>Insumos</h1>
                    <p>Administra las piezas disponibles y completa los atributos definidos por su categoría.</p>
                </div>
                <SmoothRouteLink href="/admin/catalog-items/new" className="adminPrimaryAction">Nuevo insumo</SmoothRouteLink>
            </div>

            <nav className="catalogFilters" aria-label="Filtrar por categoría">
                <button
                    type="button"
                    className={!selectedCategoryId ? "active" : ""}
                    onClick={() => selectCategory()}
                    aria-pressed={!selectedCategoryId}
                >
                    Todos
                </button>
                {categories.map((category) => (
                    <button
                        type="button"
                        className={selectedCategoryId === category.id ? "active" : ""}
                        onClick={() => selectCategory(category.id)}
                        aria-pressed={selectedCategoryId === category.id}
                        key={category.id}
                    >
                        {category.name}
                    </button>
                ))}
            </nav>

            <label className="adminSearchField">
                <span>Buscar insumos</span>
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Buscar insumo por nombre..."
                />
            </label>
            <p className="adminSearchCount" aria-live="polite">
                {totalItems} {totalItems === 1 ? "insumo encontrado" : "insumos encontrados"}
            </p>

            <div className="catalogItemGrid">
                {pageItems.length ? pageItems.map((item) => (
                    <CatalogItemCard item={item} key={item.id} />
                )) : (
                    <div className="catalogEmptyPanel">
                        <p>{query ? "No hay insumos que coincidan con la búsqueda y el filtro." : "No hay insumos para este filtro."}</p>
                        <SmoothRouteLink
                            href={selectedCategoryId
                                ? `/admin/catalog-items/new?category=${selectedCategoryId}`
                                : "/admin/catalog-items/new"}
                            className="adminSecondaryAction"
                        >
                            Crear el primero
                        </SmoothRouteLink>
                    </div>
                )}
            </div>
            <Pagination
                currentPage={currentPage}
                pageCount={pageCount}
                pageSize={12}
                totalItems={totalItems}
                itemLabel="insumos"
                onPageChange={setCurrentPage}
                variant="admin"
            />
        </>
    );
}
