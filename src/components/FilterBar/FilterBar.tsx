import type { ChangeEvent } from 'react';
import type { LureFilters, LureShape, ColorGroup } from '@/types/lure';
import { LURE_SHAPES, COLOR_GROUPS } from '@/types/lure';
import { AVAILABLE_WEIGHTS } from '@/constants/fishing';
import styles from './FilterBar.module.css';

interface FilterBarProps {
  filters: LureFilters;
  onUpdateFilter: <K extends keyof LureFilters>(key: K, value: LureFilters[K]) => void;
  onReset: () => void;
}

export function FilterBar({ filters, onUpdateFilter, onReset }: FilterBarProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.shape !== 'all' ||
    filters.colorGroup !== 'all' ||
    filters.weight !== null ||
    filters.onlyInStock;

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    onUpdateFilter('search', e.target.value);
  };

  const handleShapeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onUpdateFilter('shape', e.target.value as LureShape | 'all');
  };

  const handleColorChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onUpdateFilter('colorGroup', e.target.value as ColorGroup | 'all');
  };

  const handleStockChange = (e: ChangeEvent<HTMLInputElement>) => {
    onUpdateFilter('onlyInStock', e.target.checked);
  };

  return (
    <section className={styles.panel} aria-label="Фильтры приманок">
      <div className={styles.topRow}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Поиск по бренду, модели или цвету..."
          value={filters.search}
          onChange={handleSearchChange}
        />

        <select
          className={styles.select}
          value={filters.shape}
          onChange={handleShapeChange}
          aria-label="Форма приманки"
        >
          <option value="all">Все формы</option>
          {(Object.entries(LURE_SHAPES) as [LureShape, string][]).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={filters.colorGroup}
          onChange={handleColorChange}
          aria-label="Цветовая группа"
        >
          <option value="all">Все цвета</option>
          {(Object.entries(COLOR_GROUPS) as [ColorGroup, string][]).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={filters.onlyInStock}
            onChange={handleStockChange}
          />
          <span>Только в наличии</span>
        </label>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.weightsGroup}>
          <span className={styles.weightsLabel}>Рабочий вес:</span>
          {AVAILABLE_WEIGHTS.map((weight) => {
            const isActive = filters.weight === weight;
            return (
              <button
                key={weight}
                type="button"
                className={`${styles.weightBtn} ${isActive ? styles.weightBtnActive : ''}`}
                onClick={() => onUpdateFilter('weight', isActive ? null : weight)}
              >
                {weight} г
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <button type="button" className={styles.resetBtn} onClick={onReset}>
            Сбросить фильтры
          </button>
        )}
      </div>
    </section>
  );
}
