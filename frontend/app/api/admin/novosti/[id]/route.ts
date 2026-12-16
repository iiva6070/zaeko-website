
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "../../../../../lib/prisma";
import { getAdminSession } from "../../../../../lib/require-admin";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const statusSchema = z.object({
  published: z.boolean(),
});

function refreshPages() {
  revalidatePath("/admin");
  revalidatePath("/admin/novosti");
  revalidatePath("/novosti");
}

// OBJAVLJIVANJE I POVLAČENJE NOVOSTI

export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { message: "Nemate pravo pristupa." },
        { status: 403 }
      );
    }

    const { id } = await params;

    const body = await request.json().catch(() => null);

    const validation = statusSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { message: "Neispravni podaci." },
        { status: 400 }
      );
    }

    const existingNews = await prisma.news.findUnique({
      where: { id },
    });

    if (!existingNews) {
      return NextResponse.json(
        { message: "Novost nije pronađena." },
        { status: 404 }
      );
    }

    const { published } = validation.data;

    const news = await prisma.news.update({
      where: { id },

      data: {
        published,

        publishedAt: published
          ? existingNews.publishedAt ?? new Date()
          : null,
      },
    });

    refreshPages();

    return NextResponse.json({
      message: published
        ? "Novost je uspješno objavljena."
        : "Novost je vraćena u nacrt.",
      news,
    });
  } catch (error) {
    console.error("Greška pri promjeni statusa:", error);

    return NextResponse.json(
      { message: "Promjena statusa nije uspjela." },
      { status: 500 }
    );
  }
}

// BRISANJE NOVOSTI

export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { message: "Nemate pravo pristupa." },
        { status: 403 }
      );
    }

    const { id } = await params;

    const result = await prisma.news.deleteMany({
      where: { id },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { message: "Novost nije pronađena." },
        { status: 404 }
      );
    }

    refreshPages();

    return NextResponse.json({
      message: "Novost je uspješno obrisana.",
    });
  } catch (error) {
    console.error("Greška pri brisanju novosti:", error);

    return NextResponse.json(
      { message: "Brisanje novosti nije uspjelo." },
      { status: 500 }
    );
  }
}
