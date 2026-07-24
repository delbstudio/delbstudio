import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, projectType, message } = body;

    // Simple validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields: name, email, and message are required." },
        { status: 400 }
      );
    }

    console.log("==========================================");
    console.log("NEW CONTACT FORM SUBMISSION RECEIVED:");
    console.log(`  Name:         ${name}`);
    console.log(`  Email:        ${email}`);
    console.log(`  Project Type: ${projectType || "Not Specified"}`);
    console.log(`  Message:      ${message}`);
    console.log("==========================================");

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      // Integration with Resend when API key is provided
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from: "DELB Studio Contact Form <onboarding@resend.dev>",
          to: "hello@delbstudio.com",
          subject: `New Lead: ${name} (${projectType || "General"})`,
          html: `
            <h2>New Contact Inquiry from DELB Studio</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Project Type:</strong> ${projectType || "General Inquiry"}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; padding: 12px; background-color: #f5f5f5; border-radius: 4px;">${message}</p>
          `,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Resend API Email Delivery failed:", errText);
        // We still return success: true to the client so user gets success state,
        // but log the error on server.
      } else {
        console.log("Email successfully dispatched via Resend.");
      }
    } else {
      console.log("No RESEND_API_KEY configured. Logged submission to server console.");
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
