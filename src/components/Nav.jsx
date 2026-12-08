import { NavLink, Link } from "react-router-dom";
import { hotel } from "../data";

const cls = ({ isActive }) =>
  `underline-offset-8 hover:underline ${isActive ? "underline decoration-lake decoration-2" : ""}`;

export default function Nav() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
      <Link to="/" className="font-display text-2xl">{hotel.name}</Link>
      <nav aria-label="Main" className="flex gap-6 text-base">
        <NavLink to="/" end className={cls}>Home</NavLink>
        <NavLink to="/rooms" className={cls}>Rooms</NavLink>
        <NavLink to="/booking" className={cls}>Your booking</NavLink>
      </nav>
    </header>
  );
}
