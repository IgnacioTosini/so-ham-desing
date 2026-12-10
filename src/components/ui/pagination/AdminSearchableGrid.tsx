"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "./Pagination";
import "./_adminSearch.scss";

export interface AdminSearchEntry {
    id: string;
    name: string;
    content: ReactNode;
}

interface Props {
    entries: AdminSearchEntry[];
    className: string;
    itemLabel: string;
    placeholder?: string;
    emptyMessage?: string;
    pageSize?: number;
}

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");

export function AdminSearchableGrid({
    entries,
    className,
    itemLabel,
    placeholder = "Buscar por nombre...",
    emptyMessage = "No se encontraron resultados.",
    pageSize = 12,
}: Props) {
    const [query, setQuery] = useState("");
    const filteredEntries = useMemo(() => {
        const normalizedQuery = normalize(query.trim());
        return normalizedQuery
            ? entries.filter((entry) => normalize(entry.name).includes(normalizedQuery))
            : entries;
    }, [entries, query]);
    const { currentPage, pageCount, pageItems, setCurrentPage, totalItems } = usePagination(filteredEntries, pageSize);

    return (
        <div className="adminSearchableList">
            <label className="adminSearchField">
                <span>Buscar {itemLabel}</span>
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={placeholder}
                />
            </label>
            <p className="adminSearchCount" aria-live="polite">
                {totalItems} {itemLabel} {totalItems === 1 ? "encontrado" : "encontrados"}
            </p>
            {totalItems > 0 ? (
                <>
                    <div className={className} data-pagination-list>
                        {pageItems.map((entry) => <div className="adminSearchResult" key={entry.id}>{entry.content}</div>)}
                    </div>
                    <Pagination
                        currentPage={currentPage}
                        pageCount={pageCount}
                        pageSize={pageSize}
                        totalItems={totalItems}
                        itemLabel={itemLabel}
                        onPageChange={setCurrentPage}
                        variant="admin"
                    />
                </>
            ) : (
                <p className="adminSearchEmpty">{emptyMessage}</p>
            )}
        </div>
    );
}
