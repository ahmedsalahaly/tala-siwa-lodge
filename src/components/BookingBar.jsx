import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../BookingContext";
import { nightsBetween, todayISO } from "../lib";

export default function BookingBar({ label = "Check availability", to = "/rooms" }) {
  const { search, setSearch } = useBooking();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (nightsBetween(search.checkIn, search.checkOut) === 0) {
      setError("Choose a check-out date after your check-in date.");
      return;
    }
    setError("");
    if (to) navigate(to);
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-white p-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_8rem_auto] lg:items-end">
        <div>
          <label htmlFor="ci">Check-in</label>
          <input id="ci" type="date" min={todayISO()} value={search.checkIn}
            onChange={(e) => setSearch({ checkIn: e.target.value })} />
        </div>
        <div>
          <label htmlFor="co">Check-out</label>
          <input id="co" type="date" min={search.checkIn || todayISO()} value={search.checkOut}
            onChange={(e) => setSearch({ checkOut: e.target.value })} />
        </div>
        <div>
          <label htmlFor="gs">Guests</label>
          <select id="gs" value={search.guests} onChange={(e) => setSearch({ guests: Number(e.target.value) })}>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <button className="rounded-full bg-palm px-6 py-3 font-medium text-white hover:bg-lake sm:col-span-2 lg:col-span-1">
          {label}
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-base text-red-700">{error}</p>}
    </form>
  );
}
