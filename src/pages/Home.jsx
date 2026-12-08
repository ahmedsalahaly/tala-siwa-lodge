import { Link, useNavigate } from "react-router-dom";
import LodgeArt from "../components/LodgeArt";
import BookingBar from "../components/BookingBar";
import RoomRow from "../components/RoomRow";
import { rooms, amenities } from "../data";
import { useBooking } from "../BookingContext";
import { nightsBetween } from "../lib";

export default function Home() {
  const { search, setSearch } = useBooking();
  const navigate = useNavigate();
  const nights = nightsBetween(search.checkIn, search.checkOut);

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-6 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="font-display text-4xl leading-[1.1] sm:text-6xl">Sleep beside the salt lake.</h1>
          <p className="mt-5 max-w-[44ch]">
            Eleven rooms built from local kershef mud brick, ten minutes from Siwa town.
            Book direct for the best rate and free breakfast on every stay of two nights or more.
          </p>
        </div>
        <LodgeArt className="w-full rounded-2xl" />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <BookingBar />
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl">Rooms</h2>
            <Link to="/rooms" className="text-base underline underline-offset-4">See all rooms</Link>
          </div>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {rooms.slice(0, 3).map((r) => (
              <RoomRow key={r.id} room={r} nights={nights}
                onSelect={() => { setSearch({ roomId: r.id }); navigate("/booking"); }} />
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-3xl">On site</h2>
          <dl className="mt-10 grid gap-10 md:grid-cols-2">
            {amenities.map((a) => (
              <div key={a.name}>
                <dt className="font-display text-xl">{a.name}</dt>
                <dd className="mt-1 max-w-[46ch]">{a.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-palm text-salt">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl sm:text-4xl">Pick your dates and we will hold the room.</h2>
          <Link to="/rooms" className="mt-6 inline-block rounded-full bg-salt px-6 py-3 font-medium text-palm hover:bg-white">
            Browse rooms
          </Link>
        </div>
      </section>
    </>
  );
}
