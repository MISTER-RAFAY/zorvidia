import { Resend } from "resend";
import { siteConfig } from "@/config/site";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, website, service, message, founder } =
      await request.json();

    if (
      !name ||
      !email ||
      !message ||
      !String(email).includes("@") ||
      String(message).length > 5000
    ) {
      return Response.json(
        { error: "Please fill in a name, valid email and message." },
        { status: 400 }
      );
    }

    // Founder ki email server pe config se dhoondo.
    // Browser se aayi email par kabhi bharosa nahi karte.
    const target = siteConfig.founders.find((f) => f.name === String(founder));
    const to = target?.email || process.env.CONTACT_TO_EMAIL!;

    const { error } = await resend.emails.send({
      from: "Zorvidia Website <noreply@zorvidia.net>",
      to,
      replyTo: String(email),
      subject: `New enquiry from ${String(name).slice(0, 80)}${founder ? ` (for ${String(founder).slice(0, 60)})` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Website: ${website || "-"}`,
        `Service: ${service || "-"}`,
        `For founder: ${founder || "-"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error: "Email failed." }, { status: 500 });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}