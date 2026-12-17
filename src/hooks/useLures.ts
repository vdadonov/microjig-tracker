import { useState, useMemo, useCallback } from "react";
import type { Lure, NewLureInput, LureFilters } from "../types/lure";
import { INITIAL_LURES } from "../data/mockLures";
import { useLocalStorage } from "./useLocalStorage";

const DEFAULT_FILTERS: LureFilters = {
  search: "",
  shape: "all",
  colorGroup: "all",
  weight: null,
  onlyInStock: false,
};

export function useLures() {
  const [lures, setLures] = useLocalStorage<Lure[]>(
    "microjig-box-lures",
    INITIAL_LURES,
  );

  const [filters, setFilters] = useState<LureFilters>(DEFAULT_FILTERS);

  const addLure = useCallback(
    (newLure: NewLureInput) => {
      const lureWithId: Lure = {
        ...newLure,
        id: crypto.randomUUID(),
      };
      setLures((prev) => [lureWithId, ...prev]);
    },
    [setLures],
  );

  const updateLure = useCallback(
    (id: string, updatedFields: Partial<NewLureInput>) => {
      setLures(
        (prev) => {
          prev.map((lure) =>
            lure.id === id ? { ...lure, ...updatedFields } : lure,
          );
        },
        [setLures],
      );
    },
  );

  const deleteLure = useCallback(
    (id: string) => {
      setLures((prev) => prev.filter((lure) => lure.id !== id));
    },
    [setLures],
  );

  const changePacksCount = useCallback(
    (id: string, delta: number) => {
      setLures((prev) =>
        prev.map((lure) => {
          if (lure.id !== id) return lure;
          const nextCount = Math.max(0, lure.packsCount + delta);
          return { ...lure, packsCount: nextCount };
        }),
      );
    },
    [setLures],
  );

  const updateFilter = useCallback(
    <K extends keyof LureFilters>(key: K, value: LureFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const filteredLures = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return lures.filter((lure) => {
      if (filters.onlyInStock && lure.packsCount === 0) return false;
      if (filters.shape !== "all" && lure.shape !== filters.shape) return false;
      if (
        filters.colorGroup !== "all" &&
        lure.colorGroup !== filters.colorGroup
      )
        return false;

      if (
        filters.weight !== null &&
        !lure.optimalWeightsGrams.includes(filters.weight)
      ) {
        return false;
      }

      if (query) {
        const matchesBrand = lure.brand.toLowerCase().includes(query);
        const matchesModel = lure.model.toLowerCase().includes(query);
        const matchesColor = lure.colorName.toLowerCase().includes(query);
        if (!matchesBrand && !matchesModel && !matchesColor) return false;
      }

      return true;
    });
  }, [lures, filters]);

  const stats = useMemo(() => {
    const totalModels = lures.length;
    const totalPacks = lures.reduce((sum, item) => sum + item.packsCount, 0);
    const outOfStockCount = lures.filter(
      (item) => item.packsCount === 0,
    ).length;

    return {
      totalModels,
      totalPacks,
      outOfStockCount,
    };
  }, [lures]);

  return {
    lures,
    filteredLures,
    filters,
    stats,
    addLure,
    updateLure,
    deleteLure,
    changePacksCount,
    updateFilter,
    resetFilters,
  };
}
