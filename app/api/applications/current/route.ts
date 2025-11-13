import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const application = await prisma.application.findFirst({
      where: {
        userId: (session.user as any).id,
      },
      include: {
        documents: true,
        notes: {
          include: {
            author: true,
            lawyer: {
              include: {
                user: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!application) {
      return NextResponse.json(
        { error: "No application found" },
        { status: 404 }
      );
    }

    // Format notes for the timeline
    const formattedNotes = application.notes.map((note) => ({
      id: note.id,
      content: note.content,
      authorName: note.author.name || note.author.email,
      isLawyer: note.lawyerId !== null,
      createdAt: note.createdAt.toISOString(),
    }));

    return NextResponse.json({
      ...application,
      notes: formattedNotes,
    });
  } catch (error) {
    console.error("Get application error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
