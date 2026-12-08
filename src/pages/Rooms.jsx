import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookingBar from "../components/BookingBar";
import RoomRow from "../components/RoomRow";
import { rooms } from "../data";
import { useBooking } from "../BookingContext";
import { nightsBetween } from "../lib";

export default function Rooms() {
  const { search, setSearch } = useBooking();
  const navigate = useNavigate();
  const [sort, setSort] = useState("low");
  const nights = nightsBetween(search.checkIn, search.checkOut);

  const list = rooms
    .filter((r) => r.sleeps >= search.guests)
    .sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-6">
      <h1 className="font-display text-4xl">Rooms</h1>
      <div className="mt-6"><BookingBar label="Update search" to={null} /></div>

      <div className="mt-10 flex items-center justify-between gap-4">
        <p className="text-base">
          {list.length} {list.length === 1 ? "room fits" : "rooms fit"} {search.guests} {search.guests === 1 ? "guest" : "guests"}
        </p>
        <div className="w-44">
          <label htmlFor="sort" className="sr-only">Sort by price</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="mt-10">No room sleeps that many guests. Contact us and we will arrange two rooms together.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {list.map((r) => (
            <RoomRow key={r.id} room={r} nights={nights}
              onSelect={() => { setSearch({ roomId: r.id }); navigate("/booking"); }} />
          ))}
        </ul>
      )}
    </div>
  );
}
