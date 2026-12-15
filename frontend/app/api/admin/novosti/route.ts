
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { z } from "zod";

import { prisma } from "../../../../lib/prisma";
import { getAdminSession } from "../../../../lib/require-admin";

export const runtime = "nodejs";

const newsSchema = z.object({
  title: z.string().trim().min(3).max(150),

  description: z.string().trim().min(10).max(300),

  content: z.string().trim().min(10).max(50000),

  category: z.enum([
    "LICENCE",
    "AKTIVNOSTI",
    "STRUCNI_CLANCI",
  ]),

  published: z.boolean(),
});

function generateSlug(title: string) {
  const base = title
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${base || "novost"}-${randomUUID()}`;
}

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { message: "Nemate pravo pristupa." },
        { status: 403 }
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Neispravan format zahtjeva." },
        { status: 400 }
      );
    }

    const validation = newsSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          message: "Provjerite unesene podatke.",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    const news = await prisma.news.create({
      data: {
        title: data.title,
        slug: generateSlug(data.title),
        description: data.description,
        content: data.content,
        category: data.category,
        published: data.published,
        publishedAt: data.published
          ? new Date()
          : null,
        authorId: session.user.id,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/novosti");
    revalidatePath("/novosti");

    return NextResponse.json(
      {
        message: data.published
          ? "Novost je uspješno objavljena."
          : "Nacrt je uspješno sačuvan.",
        news,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Greška pri kreiranju novosti:", error);

    return NextResponse.json(
      {
        message: "Došlo je do greške prilikom čuvanja objave.",
      },
      { status: 500 }
    );
  }
}
