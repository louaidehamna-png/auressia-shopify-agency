import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const getResend = () => new Resend(process.env.RESEND_API_KEY!);

const schema = z.object({
  email: z.string().email(),
  activity: z.string().min(2).max(80),
  quotesPerMonth: z.string().max(20).optional(),
});

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: NextRequest) {
  let data;
  try {
    data = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const { error } = await getResend().emails.send({
    from: "Auressia <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL!,
    subject: `Inscription fondateur Relance : ${escape(data.activity)}`,
    html: `
      <h2>Nouvelle inscription, liste d'attente Auressia Relance</h2>
      <p><strong>Email :</strong> ${escape(data.email)}</p>
      <p><strong>Métier :</strong> ${escape(data.activity)}</p>
      <p><strong>Devis par mois :</strong> ${escape(data.quotesPerMonth ?? "non précisé")}</p>
    `,
    replyTo: data.email,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: "Email delivery failed" }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}
