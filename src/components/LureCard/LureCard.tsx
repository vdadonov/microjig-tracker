import { memo } from "react";
import type { Lure } from "../../types/lure";
import { LURE_SHAPES, COLOR_GROUPS, HOOK_TYPES } from "../../types/lure";
import styles from "./LureCard.module.css";

interface LureCardProps {
  lure: Lure;
  onChangePacks: (id: string, delta: number) => void;
  onEdit: (lure: Lure) => void;
  onDelete: (id: string) => void;
}

export const LureCard = memo(function LureCard({
  lure,
  onChangePacks,
  onEdit,
  onDelete,
}: LureCardProps) {
  const isOutOfStock = lure.packsCount === 0;

  return (
    <article
      className={`${styles.card} ${isOutOfStock ? styles.outOfStock : ""}`}
    >
      <header className={styles.header}>
        <div>
          <span className={styles.brand}>{lure.brand}</span>
          <h3 className={styles.title}>
            {lure.model} <span className={styles.size}>{lure.sizeInches}"</span>
          </h3>
        </div>

        <span className={styles.shapeBadge}>{LURE_SHAPES[lure.shape]}</span>
      </header>

      <div className={styles.colorRow}>
        <span className={`${styles.colorDot} ${styles[lure.colorGroup]}`} />
        <span className={styles.colorName}>{lure.colorName}</span>
        <span className={styles.colorGroupLabel}>
          ({COLOR_GROUPS[lure.colorGroup]})
        </span>
      </div>

      <div className={styles.specs}>
        <div className={styles.specRow}>
          <span className={styles.specLabel}>Веса:</span>
          <div className={styles.weightsList}>
            {lure.optimalWeightsGrams.map((weight) => (
              <span key={weight} className={styles.weightChip}>
                {weight} г
              </span>
            ))}
          </div>
        </div>

        <div className={styles.specRow}>
          <span className={styles.specLabel}>Крючок:</span>
          <span className={styles.hookValue}>
            {HOOK_TYPES[lure.recommendedHook.type]} #{lure.recommendedHook.size}
          </span>
        </div>
      </div>

      {lure.notes && <p className={styles.notes}>{lure.notes}</p>}

      <footer className={styles.footer}>
        <div className={styles.stockControl}>
          <button
            type="button"
            className={styles.counterBtn}
            onClick={() => onChangePacks(lure.id, -1)}
            disabled={isOutOfStock}
            aria-label="Уменьшить количество пачек"
          >
            −
          </button>

          <span className={styles.packsCount}>
            {isOutOfStock ? "В список покупок" : `${lure.packsCount} пач.`}
          </span>

          <button
            type="button"
            className={styles.counterBtn}
            onClick={() => onChangePacks(lure.id, 1)}
            aria-label="Добавить пачку"
          >
            +
          </button>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={() => onEdit(lure)}
            title="Редактировать"
          >
            Изм.
          </button>
          <button
            type="button"
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            onClick={() => onDelete(lure.id)}
            title="Удалить"
          >
            ×
          </button>
        </div>
      </footer>
    </article>
  );
});
