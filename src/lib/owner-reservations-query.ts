import { queryOptions } from "@tanstack/react-query";
import { listOwnerReservations } from "./owner-reservations.functions";
import type { OwnerFilter } from "./owner-reservations";

export const ownerReservationsOptions = (filter: OwnerFilter) => queryOptions({
  queryKey: ["owner-reservations", filter],
  queryFn: () => listOwnerReservations({ data: filter }),
  staleTime: 0,
  retry: false,
});