// All hotel content lives here. Edit freely.

export const hotel = {
  name: "Tala Siwa Lodge",
  address: "Shali Road, Siwa Oasis, Matrouh, Egypt",
  phone: "+20 100 000 0000",
  email: "stay@talasiwa.example",
  checkIn: "2:00 pm",
  checkOut: "12:00 pm",
};

export const rooms = [
  {
    id: "dune",
    name: "Dune Room",
    sleeps: 2,
    size: 24,
    price: 2400,
    text: "A cool kershef-walled room with a palm-trunk ceiling and a small courtyard.",
    features: ["Queen bed", "Courtyard", "Air conditioning"],
    color: "#E0A64A",
  },
  {
    id: "palm",
    name: "Palm Garden Suite",
    sleeps: 3,
    size: 38,
    price: 3600,
    text: "Opens straight onto the date-palm garden. Sleeps a couple plus one.",
    features: ["King bed + day bed", "Private garden", "Breakfast included"],
    color: "#17A2A0",
  },
  {
    id: "lake",
    name: "Salt Lake Suite",
    sleeps: 4,
    size: 52,
    price: 5200,
    text: "Two bedrooms and a roof terrace that faces the lake at sunset.",
    features: ["Two bedrooms", "Roof terrace", "Breakfast included"],
    color: "#12302B",
  },
  {
    id: "family",
    name: "Oasis House",
    sleeps: 4,
    size: 70,
    price: 7800,
    text: "A whole house for a family or small group, with its own kitchen and pool.",
    features: ["Private pool", "Kitchen", "Breakfast included"],
    color: "#17A2A0",
  },
];

export const amenities = [
  { name: "Salt pool", text: "A spring-fed pool you can float in, open from sunrise to 9 pm." },
  { name: "Siwan kitchen", text: "Dinner built around local dates, olives and lamb. Vegetarian options every night." },
  { name: "Lake and desert trips", text: "Half-day trips to Cleopatra's Spring and the dunes, booked at reception." },
  { name: "Bicycles", text: "Free for guests. The town centre is a 12 minute ride away." },
];
