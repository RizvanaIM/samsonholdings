import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, sector, message } = body as {
      name?: string;
      email?: string;
      phone?: string;
      sector?: string;
      message?: string;
    };

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    // =========================================================================
    // PRODUCTION EMAIL INTEGRATION PLACEHOLDER
    // =========================================================================
    // Option A: Using Resend (Recommended for Next.js + Vercel)
    //   1. Run: npm install resend
    //   2. Add RESEND_API_KEY=re_xxx to your .env.local and Vercel env vars
    //   3. Uncomment below:
    //
    //   const { Resend } = await import("resend");
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: "Samson Holdings Website <onboarding@resend.dev>",
    //     to: ["info@samsonholdings.lk"], // Your company email
    //     replyTo: email,
    //     subject: `[Website Inquiry - ${sector || "General"}] from ${name}`,
    //     text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nSector: ${sector || "General"}\n\nMessage:\n${message}`,
    //   });
    // =========================================================================

    console.log("New Samson Holdings inquiry received:", {
      name,
      email,
      phone,
      sector,
      message,
    });

    return NextResponse.json({
      ok: true,
      message: "Your message has been received by Samson Holdings (Pvt) Ltd.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now." },
      { status: 500 }
    );
  }
}
