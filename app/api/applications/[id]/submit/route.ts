import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const application = await prisma.application.findUnique({
      where: { id: params.id },
    });

    if (!application) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 }
      );
    }

    if (application.userId !== (session.user as any).id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Validate all documents are complete
    if (
      !application.workContractComplete ||
      !application.companyCertComplete ||
      !application.degreeProofComplete ||
      !application.criminalRecordComplete
    ) {
      return NextResponse.json(
        { error: "Application incomplete" },
        { status: 400 }
      );
    }

    const updatedApplication = await prisma.application.update({
      where: { id: params.id },
      data: {
        status: "SUBMITTED",
        submittedAt: new Date(),
      },
    });

    // TODO: Send email notification to lawyer
    // TODO: Send confirmation email to user

    return NextResponse.json(updatedApplication);
  } catch (error) {
    console.error("Submit application error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
