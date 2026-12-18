"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { assertAdminSession } from "@/lib/adminAuth";

const normalizeName = (value: string) => value.trim().replace(/\s+/g, " ");
const createSlug = (value: string) => value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const revalidateAccessoryCategories = () => {
    revalidateTag("products", "max");
    revalidatePath("/");
    revalidatePath("/admin/accessory-types");
    revalidatePath("/admin/products");
};

export async function getAccessoryCategories(includeInactive = true) {
    return prisma.accessoryCategory.findMany({
        where: includeInactive ? undefined : { isActive: true },
        include: { _count: { select: { products: true } } },
        orderBy: [{ order: "asc" }, { name: "asc" }],
    });
}

export async function createAccessoryCategory(nameInput: string) {
    await assertAdminSession();
    const name = normalizeName(nameInput);
    const slug = createSlug(name);
    if (!name) throw new Error("Ingresá un nombre para el tipo de accesorio.");
    if (name.length > 40) throw new Error("El nombre no puede superar los 40 caracteres.");
    if (!slug) throw new Error("El nombre debe incluir letras o números.");
    if (await prisma.accessoryCategory.findFirst({ where: { OR: [{ name }, { slug }] }, select: { id: true } })) {
        throw new Error("Ya existe un tipo de accesorio con ese nombre.");
    }

    const last = await prisma.accessoryCategory.findFirst({ orderBy: { order: "desc" }, select: { order: true } });
    const category = await prisma.accessoryCategory.create({
        data: { name, slug, order: (last?.order ?? -1) + 1 },
    });
    revalidateAccessoryCategories();
    return category;
}

export async function updateAccessoryCategory(id: string, nameInput: string, isActive: boolean) {
    await assertAdminSession();
    const name = normalizeName(nameInput);
    const slug = createSlug(name);
    if (!name) throw new Error("Ingresá un nombre para el tipo de accesorio.");
    if (name.length > 40) throw new Error("El nombre no puede superar los 40 caracteres.");
    if (!slug) throw new Error("El nombre debe incluir letras o números.");
    if (await prisma.accessoryCategory.findFirst({ where: { id: { not: id }, OR: [{ name }, { slug }] }, select: { id: true } })) {
        throw new Error("Ya existe un tipo de accesorio con ese nombre.");
    }

    const category = await prisma.accessoryCategory.update({
        where: { id },
        data: { name, slug, isActive },
    });
    revalidateAccessoryCategories();
    return category;
}

export async function deleteAccessoryCategory(id: string) {
    await assertAdminSession();
    const category = await prisma.accessoryCategory.findUnique({
        where: { id },
        include: { _count: { select: { products: true } } },
    });
    if (!category) throw new Error("Tipo de accesorio no encontrado.");
    if (category._count.products > 0) {
        throw new Error(`No se puede eliminar porque está asignado a ${category._count.products} producto(s).`);
    }

    await prisma.accessoryCategory.delete({ where: { id } });
    revalidateAccessoryCategories();
}
