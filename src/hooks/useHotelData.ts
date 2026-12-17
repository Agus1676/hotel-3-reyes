"use client";

import { useCallback, useEffect, useState } from "react";
import { dataService, HOTEL_DATA_EVENT } from "@/lib/data-service";
import { SEED_HOTEL_DATA } from "@/lib/seed-data";
import type { HotelData } from "@/types/hotel";

export function useHotelData(initialData?: HotelData) {
  const [data, setData] = useState<HotelData>(initialData ?? SEED_HOTEL_DATA);
  const [mode, setMode] = useState<"neon" | "local">("local");
  const [loading, setLoading] = useState(!initialData);

  const refresh = useCallback(async () => {
    try {
      const next = await dataService.getHotelData();
      setData(next);
      setMode(dataService.getMode());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();

    const handleUpdate = () => {
      refresh();
    };
    window.addEventListener(HOTEL_DATA_EVENT, handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener(HOTEL_DATA_EVENT, handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, [refresh]);

  return { data, mode, loading, refresh };
}
