import { egp } from "../lib";

export default function RoomRow({ room, nights, onSelect }) {
  return (
    <li className="grid gap-4 py-7 md:grid-cols-[7rem_1fr_auto] md:items-center md:gap-8">
      <div className="h-20 w-28 rounded-lg" style={{ background: room.color }} aria-hidden="true">
        <svg viewBox="0 0 112 80" className="h-full w-full">
          <path d="M16 80 V50 H34 V36 H54 V24 H78 V36 H96 V80Z" fill="#F6F8F7" opacity=".9" />
        </svg>
      </div>
      <div>
        <h3 className="font-display text-2xl">{room.name}</h3>
        <p className="mt-1 max-w-[52ch]">{room.text}</p>
        <p className="mt-2 text-base">
          Sleeps {room.sleeps}, {room.size} m². {room.features.join(", ")}.
        </p>
      </div>
      <div className="md:text-right">
        <p className="font-display text-2xl">{egp(room.price)}<span className="font-body text-base"> / night</span></p>
        {nights > 0 && <p className="text-base">{egp(room.price * nights)} for {nights} {nights === 1 ? "night" : "nights"}</p>}
        <button onClick={onSelect}
          className="mt-3 rounded-full border border-palm px-5 py-2 text-base font-medium hover:bg-palm hover:text-white">
          Select room
        </button>
      </div>
    </li>
  );
}
