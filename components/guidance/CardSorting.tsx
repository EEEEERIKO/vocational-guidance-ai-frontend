"use client";

import { AnimatePresence, motion, useMotionValue, useTransform } from "motion/react";
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Check, Edit3, Trash2, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useAnimationInfrastructure } from "@/components/animation/AnimationInfrastructureProvider";
import { playCardInteractionSound } from "@/lib/animation/tickSound";
import { MotionTrail } from "@/components/guidance/MotionTrail";

export type CardClassification = "interested" | "not-interested";

type CardSortingProps = {
  options: string[];
  interested: string[];
  notInterested: string[];
  icons: Record<string, LucideIcon>;
  onClassify: (option: string, classification: CardClassification | null) => void;
};

const uniqueOptions = (options: string[]) => [...new Set(options)];
const DROP_THRESHOLD = 170;

function shuffleOptions(options: string[]): string[] {
  const shuffled = [...options];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function CardPile({
  title,
  options,
  side,
  onReturn,
  icons,
  isHighlighted = false,
}: {
  title: string;
  options: string[];
  side: "left" | "right";
  onReturn: (option: string) => void;
  icons: Record<string, LucideIcon>;
  isHighlighted?: boolean;
}) {
  const visibleCards = options.slice(-6);
  const [isEditing, setIsEditing] = useState(false);

  const editorModal = isEditing ? (
    <div className="card-sort-pile__editor-backdrop" onClick={() => setIsEditing(false)}>
      <div className="card-sort-pile__editor" role="dialog" aria-modal="true" aria-label={`Editar cartas de ${title}`} onClick={(event) => event.stopPropagation()}>
        <div className="card-sort-pile__editor-heading">
          <strong>{title}</strong>
          <button type="button" aria-label="Cerrar edición" onClick={() => setIsEditing(false)}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="card-sort-pile__editor-list">
          {options.map(option => {
            const OptionIcon = icons[option];
            return (
              <div key={option} className="card-sort-pile__editor-card">
                {OptionIcon ? <OptionIcon aria-hidden="true" /> : null}
                <span>{option}</span>
                <button type="button" aria-label={`Eliminar ${option} de ${title}`} onClick={() => { playCardInteractionSound("remove"); onReturn(option); }}>
                  <Trash2 aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
    <motion.section
      className={`card-sort-pile card-sort-pile--${side} ${isHighlighted ? "is-highlighted" : ""}`}
      animate={isHighlighted ? { y: -5, scale: 1.035 } : { y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      aria-label={`${title}: ${options.length} clasificadas`}
    >
      <div className="card-sort-pile__heading">
        {side === "left" ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        <div>
          <h2>{title}</h2>
        </div>
        </div>

      <motion.div
        key={options.length}
        className="card-sort-pile__stack"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        aria-hidden="true"
      >
        {visibleCards.map((option, index) => (
          <div
            key={option}
            className="card-sort-pile__stack-card"
            style={{
              transform: `translate(-50%, ${Math.min(index, 4) * 4}px) rotate(${((index % 3) - 1) * 2}deg)`,
              zIndex: index,
            }}
          >
            {(() => {
              const OptionIcon = icons[option];
              return OptionIcon ? <OptionIcon aria-hidden="true" /> : null;
            })()}
            <span>{option}</span>
          </div>
        ))}
        {!options.length && <span className="card-sort-pile__empty">Arrastra aquí</span>}
      </motion.div>

      {options.length > 0 && (
        <>
          <button type="button" className="card-sort-pile__edit-button" onClick={() => { playCardInteractionSound("edit"); setIsEditing(true); }}>
            <Edit3 aria-hidden="true" />
            Editar cartas
          </button>

        </>
      )}
    </motion.section>
    {typeof document !== "undefined" && editorModal ? createPortal(editorModal, document.body) : null}
    </>
  );
}

function ActiveSortableCard({
  option,
  icon: OptionIcon,
  reducedMotion,
  isDragging,
  onClassify,
  onDraggingChange,
  onDragPosition,
}: {
  option: string;
  icon?: LucideIcon;
  reducedMotion: boolean;
  isDragging: boolean;
  onClassify: (option: string, classification: CardClassification) => void;
  onDraggingChange: (isDragging: boolean) => void;
  onDragPosition: (offsetX: number) => void;
}) {
  // This MotionValue belongs to this card instance only. When the option changes,
  // AnimatePresence mounts a new component with x=0 instead of reusing the drop x.
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-220, 0, 220], [-9, 0, 9]);
  const dragScale = useTransform(dragX, [-220, 0, 220], [1.04, 1, 1.04]);
  const dragTilt = useTransform(dragX, [-220, 0, 220], [13, 0, -13]);

  return (
    <>
      <MotionTrail x={dragX} visible={isDragging} reducedMotion={reducedMotion} />
      <motion.div
        className="card-sorter__active-card"
        style={{ x: dragX, rotate: reducedMotion ? 0 : dragRotate, rotateY: reducedMotion ? 0 : dragTilt, scale: reducedMotion ? 1 : dragScale, transformPerspective: 900 }}
        animate={!isDragging && !reducedMotion ? { y: [0, -3, 0] } : { y: 0 }}
        transition={{ duration: 3.2, repeat: isDragging || reducedMotion ? 0 : Infinity, ease: "easeInOut" }}
        drag={reducedMotion ? false : "x"}
      dragConstraints={{ left: -240, right: 240 }}
      dragElastic={0.18}
      dragSnapToOrigin={!reducedMotion}
      dragTransition={{ bounceStiffness: 520, bounceDamping: 30 }}
      whileDrag={reducedMotion ? undefined : { zIndex: 10 }}
      onDragStart={() => { playCardInteractionSound("drag"); onDraggingChange(true); }}
      onDrag={(_, info) => onDragPosition(info.offset.x)}
      onDragEnd={(_, info) => {
        onDraggingChange(false);
        onDragPosition(0);
        const destination = info.offset.x <= -DROP_THRESHOLD
          ? "not-interested"
          : info.offset.x >= DROP_THRESHOLD
            ? "interested"
            : null;

        if (destination) {
          playCardInteractionSound("drop");
          onClassify(option, destination);
        }
      }}
      >
        {OptionIcon ? <OptionIcon aria-hidden="true" className="card-sorter__active-icon" /> : null}
        <strong>{option}</strong>
      </motion.div>
    </>
  );
}

export function CardSorting({ options, interested, notInterested, icons, onClassify }: CardSortingProps) {
  const { reducedMotion } = useAnimationInfrastructure();
  const validOptions = useMemo(() => shuffleOptions(uniqueOptions(options)), [options]);
  const classified = useMemo(() => new Set([...interested, ...notInterested]), [interested, notInterested]);
  const remaining = validOptions.filter(option => !classified.has(option));
  const activeOption = remaining[0] ?? null;
  const [isDragging, setIsDragging] = useState(false);
  const [hoverTarget, setHoverTarget] = useState<"left" | "right" | null>(null);
  const [undoStack, setUndoStack] = useState<Array<{ option: string; previous: CardClassification | null }>>([]);
  const showDragHints = interested.length === 0 && notInterested.length === 0;

  const classifyCard = (option: string, classification: CardClassification | null) => {
    const previous = interested.includes(option)
      ? "interested"
      : notInterested.includes(option)
        ? "not-interested"
        : null;
    if (previous === classification) return;
    setUndoStack(current => [...current, { option, previous }]);
    onClassify(option, classification);
  };

  const undoLastClassification = () => {
    const last = undoStack.at(-1);
    if (!last) return;
    playCardInteractionSound("remove");
    setUndoStack(current => current.slice(0, -1));
    onClassify(last.option, last.previous);
  };

  const handleDragPosition = (offsetX: number) => {
    if (Math.abs(offsetX) < 75) {
      setHoverTarget(null);
    } else {
      setHoverTarget(offsetX < 0 ? "left" : "right");
    }
  };
  const sideHints = showDragHints && typeof document !== "undefined"
    ? createPortal(
      <>
        <motion.div
          className="card-sorter__side-hint card-sorter__side-hint--left"
          initial={{ opacity: 0, x: -12 }}
          animate={reducedMotion ? { opacity: 1, x: 0 } : { opacity: [0.55, 1, 0.55], x: [-12, 0, -12] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          ← Arrastra aquí si no te gusta
        </motion.div>
        <motion.div
          className="card-sorter__side-hint card-sorter__side-hint--right"
          initial={{ opacity: 0, x: 12 }}
          animate={reducedMotion ? { opacity: 1, x: 0 } : { opacity: [0.55, 1, 0.55], x: [12, 0, 12] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        >
          Arrastra aquí si te gusta →
        </motion.div>
      </>,
      document.body,
    )
    : null;

  if (!validOptions.length) return null;

  return (
    <motion.div
      className="card-sorter"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {sideHints}
      <div className="card-sorter__environment" aria-hidden="true">
        <span className="card-sorter__sun" />
        <span className="card-sorter__cloud card-sorter__cloud--one" />
        <span className="card-sorter__cloud card-sorter__cloud--two" />
        <span className="card-sorter__hill card-sorter__hill--back" />
        <span className="card-sorter__hill card-sorter__hill--front" />
        <span className="card-sorter__spark card-sorter__spark--one" />
        <span className="card-sorter__spark card-sorter__spark--two" />
      </div>
      <div className="card-sorter__board">
        <CardPile title="No me interesa" options={notInterested} side="left" icons={icons} isHighlighted={hoverTarget === "left"} onReturn={(option) => classifyCard(option, null)} />

        <div className="card-sorter__active-area">
          <AnimatePresence mode="wait" initial={false}>
            {activeOption ? (
              <motion.div
                key={activeOption}
                className="card-sorter__active-card-wrap"
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.92, y: reducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.88 }}
              >
                <ActiveSortableCard
                  option={activeOption}
                  icon={icons[activeOption]}
                  reducedMotion={reducedMotion}
                  isDragging={isDragging}
                  onClassify={classifyCard}
                  onDraggingChange={setIsDragging}
                  onDragPosition={handleDragPosition}
                />
                <motion.span
                  className="card-sorter__drag-hint card-sorter__drag-hint--outside"
                  animate={!isDragging && !reducedMotion ? { x: [0, 5, 0] } : { x: 0 }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
                >
                  {isDragging ? "Suelta" : "← Arrastra →"}
                </motion.span>
              </motion.div>
            ) : (
              <motion.div className="card-sorter__complete" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Check aria-hidden="true" />
                <strong>¡Listo! Clasificaste todas las actividades.</strong>
                <span>Revisa tus grupos si quieres corregir alguna respuesta.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <CardPile title="Me interesa" options={interested} side="right" icons={icons} isHighlighted={hoverTarget === "right"} onReturn={(option) => classifyCard(option, null)} />
      </div>
      <div className="card-sorter__bottom-bar">
        <button type="button" className="card-sorter__undo" disabled={!undoStack.length} onClick={undoLastClassification}>
          <ArrowLeft aria-hidden="true" /> Deshacer
        </button>
      </div>
    </motion.div>
  );
}
