
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      company,
      email,
      phone,
      service,
      message,
    } = body;

    // Validacija obaveznih polja
    if (
      ![fullName, email, service, message].every(
        (value) =>
          typeof value === "string" && value.trim().length > 0
      )
    ) {
      return NextResponse.json(
        { error: "Popunite sva obavezna polja." },
        { status: 400 }
      );
    }

    // Validacija e-mail adrese
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "E-mail adresa nije validna." },
        { status: 400 }
      );
    }

     // Validacija broja telefona
        const phoneRegex = /^\+?[0-9]{6,15}$/;

        if (
        phone !== undefined &&
        phone !== "" &&
        (typeof phone !== "string" || !phoneRegex.test(phone))
        ) {
        return NextResponse.json(
            { error: "Broj telefona nije validan." },
            { status: 400 }
        );
        }

    // Nazivi usluga
    const services: Record<string, string> = {
      "zastita-na-radu": "Zaštita na radu",
      "zastita-zivotne-sredine": "Zaštita životne sredine",
      "zastita-od-pozara": "Zaštita od požara",
      "ostalo": "Ostalo",
    };

    if (!Object.hasOwn(services, service)) {
      return NextResponse.json(
        { error: "Izaberite validnu oblast interesovanja." },
        { status: 400 }
      );
    }

    // Provjera konfiguracije
    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.CONTACT_EMAIL
    ) {
      throw new Error("SMTP konfiguracija nije potpuna.");
    }

    // Povezivanje sa Gmail SMTP servisom
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Slanje e-maila
    await transporter.sendMail({
      from: `"ZAEKO web sajt" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: "Novi upit – ZAEKO web sajt",

      text: `
Primljen je novi upit putem ZAEKO web sajta.

Ime i prezime: ${fullName}
Naziv preduzeća: ${company || "Nije navedeno"}
E-mail: ${email}
Telefon: ${phone || "Nije navedeno"}
Oblast interesovanja: ${services[service]}

Poruka:
${message}
      `,
    });

    return NextResponse.json(
      { success: true, message: "Upit je uspješno poslat." },
      { status: 200 }
    );

  } catch (error) {
    console.error("Greška prilikom slanja upita:", error);

    return NextResponse.json(
      { error: "Došlo je do greške prilikom slanja upita." },
      { status: 500 }
    );
  }
}
