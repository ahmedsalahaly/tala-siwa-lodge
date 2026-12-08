import { hotel } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 text-base md:grid-cols-3">
        <div>
          <p className="font-display text-xl">{hotel.name}</p>
          <p className="mt-1">{hotel.address}</p>
        </div>
        <div>
          <p>{hotel.phone}</p>
          <p><a className="underline underline-offset-4" href={`mailto:${hotel.email}`}>{hotel.email}</a></p>
        </div>
        <div>
          <p>Check-in from {hotel.checkIn}</p>
          <p>Check-out by {hotel.checkOut}</p>
        </div>
      </div>
    </footer>
  );
}
