import { useCallback } from "react";
import type { Lure } from "./types/lure";
import { useLures } from "./hooks/useLures";
import { LureCard } from "./components/LureCard/LureCard";
import { FilterBar } from './components/FilterBar/FilterBar';
import styles from "./App.module.css";

export function App() {
  const {
    filteredLures,
    filters,
    stats,
    changePacksCount,
    deleteLure,
    updateFilter,
    resetFilters,
  } = useLures();

  const handleEdit = useCallback((lure: Lure) => {
    console.log("Редактирование приманки:", lure);
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>MicroJig Box</h1>
          <p className={styles.subtitle}>
            Арсенал и остатки силиконовых приманок
          </p>
        </div>

        <div className={styles.stats}>
          <div className={styles.statBadge}>
            Моделей: <strong>{stats.totalModels}</strong>
          </div>
          <div className={styles.statBadge}>
            Всего пачек: <strong>{stats.totalPacks}</strong>
          </div>
          <div className={styles.statBadge}>
            Закончились:{" "}
            <span className={styles.statHighlight}>
              {stats.outOfStockCount}
            </span>
          </div>
        </div>
      </header>

      <FilterBar
        filters={filters}
        onUpdateFilter={updateFilter}
        onReset={resetFilters}
      />

      <main>
        {filteredLures.length > 0 ? (
          <div className={styles.grid}>
            {filteredLures.map((lure) => (
              <LureCard
                key={lure.id}
                lure={lure}
                onChangePacks={changePacksCount}
                onEdit={handleEdit}
                onDelete={deleteLure}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            Приманки не найдены. Попробуйте изменить фильтры или добавить новую
            позицию.
          </div>
        )}
      </main>
    </div>
  );
}
export default App;
