import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File;
    const documentType = formData.get("documentType") as string;
    const applicationId = formData.get("applicationId") as string;

    if (!file || !documentType || !applicationId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify application belongs to user
    const application = await prisma.application.findUnique({
      where: { id: applicationId },
    });

    if (!application || application.userId !== (session.user as any).id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // In production, upload to S3 or similar
    // For now, we'll just store metadata
    const fileUrl = `/uploads/${Date.now()}-${file.name}`;

    // Create or update document
    const document = await prisma.document.create({
      data: {
        applicationId,
        type: documentType,
        fileName: file.name,
        fileUrl,
        fileSize: file.size,
        mimeType: file.type,
      },
    });

    // Update application completion status
    const updateData: any = {};
    switch (documentType) {
      case "WORK_CONTRACT":
        updateData.workContractComplete = true;
        break;
      case "COMPANY_CERTIFICATE":
        updateData.companyCertComplete = true;
        break;
      case "DEGREE_CERTIFICATE":
      case "PROOF_OF_EMPLOYMENT":
        updateData.degreeProofComplete = true;
        break;
      case "CRIMINAL_RECORD":
        updateData.criminalRecordComplete = true;
        break;
    }

    await prisma.application.update({
      where: { id: applicationId },
      data: updateData,
    });

    return NextResponse.json(document);
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
