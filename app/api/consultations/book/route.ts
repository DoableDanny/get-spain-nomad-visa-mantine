import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { name, email, date, time } = await request.json();

    if (!name || !email || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Combine date and time to create scheduledAt
    const scheduledDate = new Date(date);
    const [hours, minutes] = time.split(":");
    scheduledDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    // Create consultation record
    const consultation = await prisma.consultation.create({
      data: {
        userId: (session.user as any).id,
        scheduledAt: scheduledDate,
        duration: 30,
        status: "PENDING",
        paymentStatus: "PENDING",
        amount: 3000, // €30.00 in cents
      },
    });

    // Create Stripe checkout session
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "eur",
            unit_amount: 3000, // €30.00
            product_data: {
              name: "Immigration Lawyer Consultation",
              description: `30-minute consultation scheduled for ${scheduledDate.toLocaleDateString()} at ${time}`,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        consultationId: consultation.id,
        userId: (session.user as any).id,
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/#booking`,
    });

    // Update consultation with payment intent ID
    await prisma.consultation.update({
      where: { id: consultation.id },
      data: { paymentIntentId: checkoutSession.id },
    });

    return NextResponse.json({
      checkoutUrl: checkoutSession.url,
      consultationId: consultation.id,
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
