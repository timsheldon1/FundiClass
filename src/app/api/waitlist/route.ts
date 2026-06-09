import { getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || !body.name || !body.phone || !body.county || !body.interest) {
    return Response.json({ error: "All fields are required." }, { status: 400 });
  }

  const phone = String(body.phone).replace(/\D/g, "");
  if (phone.length !== 9) {
    return Response.json(
      { error: "Enter a valid 9-digit Safaricom number." },
      { status: 400 }
    );
  }

  let supabase;
  try {
    supabase = getSupabase();
  } catch {
    return Response.json({ error: "Service unavailable. Try again later." }, { status: 500 });
  }

  const { error } = await supabase.from("waitlist").insert({
    name: String(body.name).slice(0, 100),
    phone: `+254${phone}`,
    county: String(body.county).slice(0, 50),
    interest: String(body.interest).slice(0, 50),
  });

  if (error) {
    if (error.code === "23505") {
      return Response.json(
        { error: "This phone number is already on the waitlist!" },
        { status: 409 }
      );
    }
    console.error("Supabase waitlist insert error:", error);
    return Response.json(
      { error: "Could not save. Please try again." },
      { status: 500 }
    );
  }

  return Response.json({ success: true }, { status: 201 });
}
