/** Static event facts (the parts that never change). */
export const EVENT = {
  name: "VIBE OUT PARTY",
  short: "Vibe Out",
  presenter: "TribeWave Records",
  tagline: "10PM till dawn",
  dateLabel: "December 16",
  dayLabel: "Wednesday",
  dateLong: "Wednesday, 16 December 2026",
  timeLabel: "10 PM – Till Dawn",
  // 10 PM Lagos time (WAT, UTC+1); "till dawn" ≈ 6 AM
  startsAt: "2026-12-16T22:00:00+01:00",
  endsAt: "2026-12-17T06:00:00+01:00",
  capacity: 35, // fallback only — the live number comes from the database
  venue: "De'Heavens Hotel Suit Club",
  area: "Home Foundation B/Stop, Isheri Road",
  address: "De'Heavens Hotel Suit Club, Home Foundation B/Stop, Isheri Road, Lagos",
  mapsQuery: "De'Heavens Hotel, Home Foundation Bus Stop, Isheri Road, Lagos, Nigeria",
  gatePrice: 5000,
  contacts: ["08141276327", "09049274341"],
};

/** 0814… → https://wa.me/234814… */
export const whatsappUrl = (local: string, text = "Hi, I'm asking about VIBE OUT PARTY") =>
  `https://wa.me/234${local.replace(/^0/, "")}?text=${encodeURIComponent(text)}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  EVENT.mapsQuery,
)}`;

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");

export type PublicStatus = {
  capacity: number;
  registered: number;
  confirmed: number;
  remaining: number;
  bookings_open: boolean;
  bank_name: string;
  account_number: string;
  account_name: string;
  categories: { id: string; slug: string; name: string; price: number; description: string | null }[];
};
