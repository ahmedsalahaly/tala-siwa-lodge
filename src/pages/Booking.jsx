import { useState } from "react";
import { Link } from "react-router-dom";
import BookingBar from "../components/BookingBar";
import { rooms, hotel } from "../data";
import { useBooking } from "../BookingContext";
import { egp, nightsBetween } from "../lib";

const TAX_RATE = 0.22; // service charge and taxes

export default function Booking() {
  const { search } = useBooking();
  const room = rooms.find((r) => r.id === search.roomId);
  const nights = nightsBetween(search.checkIn, search.checkOut);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [reference, setReference] = useState(null);

  if (!room) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="font-display text-4xl">Your booking</h1>
        <p className="mt-4">You have not chosen a room yet.</p>
        <Link to="/rooms" className="mt-6 inline-block rounded-full bg-palm px-6 py-3 font-medium text-white hover:bg-lake">Browse rooms</Link>
      </div>
    );
  }

  const subtotal = room.price * nights;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;

  const validate = () => {
    const e = {};
    if (nights === 0) e.dates = "Choose valid dates first.";
    if (search.guests > room.sleeps) e.guests = `This room sleeps ${room.sleeps}. Choose another room or fewer guests.`;
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 8) e.phone = "Enter a phone number with at least 8 digits.";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setReference("TS-" + Math.random().toString(36).slice(2, 8).toUpperCase());
    }
  };

  if (reference) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20">
        <h1 className="font-display text-4xl">Booking confirmed</h1>
        <p className="mt-4">
          Thank you, {form.name.split(" ")[0]}. Your reference is <strong>{reference}</strong>.
          We sent the details to {form.email}.
        </p>
        <p className="mt-4">
          {room.name}, {search.checkIn} to {search.checkOut}. Check-in from {hotel.checkIn}.
        </p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-palm px-6 py-3 font-medium text-white hover:bg-lake">Back to home</Link>
      </div>
    );
  }

  const field = (id, label, type = "text") => (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={form[id]} aria-invalid={!!errors[id]}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })} />
      {errors[id] && <p role="alert" className="mt-1 text-base text-red-700">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-6 lg:grid-cols-[1fr_22rem]">
      <div>
        <h1 className="font-display text-4xl">Your booking</h1>
        <div className="mt-6"><BookingBar label="Update dates" to={null} /></div>
        {errors.dates && <p role="alert" className="mt-2 text-base text-red-700">{errors.dates}</p>}
        {errors.guests && <p role="alert" className="mt-2 text-base text-red-700">{errors.guests}</p>}

        <form onSubmit={submit} className="mt-10 grid gap-5" noValidate>
          <h2 className="font-display text-2xl">Guest details</h2>
          {field("name", "Full name")}
          {field("email", "Email", "email")}
          {field("phone", "Phone", "tel")}
          <button className="mt-2 w-fit rounded-full bg-palm px-8 py-3 font-medium text-white hover:bg-lake">
            Confirm booking
          </button>
          <p className="text-base">You pay at the lodge. Free cancellation until 48 hours before check-in.</p>
        </form>
      </div>

      <aside aria-label="Price summary" className="h-fit rounded-2xl border border-line bg-white p-6">
        <h2 className="font-display text-2xl">{room.name}</h2>
        <p className="mt-1 text-base">
          {nights > 0 ? `${nights} ${nights === 1 ? "night" : "nights"}, ${search.guests} ${search.guests === 1 ? "guest" : "guests"}` : "Choose your dates"}
        </p>
        <dl className="mt-5 grid grid-cols-[1fr_auto] gap-y-2 text-base">
          <dt>{egp(room.price)} x {nights}</dt><dd>{egp(subtotal)}</dd>
          <dt>Service and taxes (22%)</dt><dd>{egp(tax)}</dd>
          <dt className="border-t border-line pt-3 font-bold">Total</dt>
          <dd className="border-t border-line pt-3 font-bold">{egp(total)}</dd>
        </dl>
        <Link to="/rooms" className="mt-5 inline-block text-base underline underline-offset-4">Change room</Link>
      </aside>
    </div>
  );
}
