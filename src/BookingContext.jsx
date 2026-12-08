import { createContext, useContext, useState } from "react";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [search, setSearchState] = useState({ checkIn: "", checkOut: "", guests: 2, roomId: null });
  const setSearch = (patch) => setSearchState((s) => ({ ...s, ...patch }));
  return <BookingContext.Provider value={{ search, setSearch }}>{children}</BookingContext.Provider>;
}

export const useBooking = () => useContext(BookingContext);
