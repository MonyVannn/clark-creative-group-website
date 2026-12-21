import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Cube, { type CubeKind } from "../v2/Cube";

type ListOrderItem = "front" | "middle" | "back";

interface ShuffleCardsProps {
  onActiveCardChange?: (index: number) => void;
  /** Turn to this card (0 Story, 1 Space, 2 System) when it changes. */
  jumpTo?: number | null;
}

const ShuffleCards = ({ onActiveCardChange, jumpTo }: ShuffleCardsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasEnteredView = useInView(containerRef, { once: true, amount: 0.35 });

  const [order, setOrder] = useState<ListOrderItem[]>([
    "front",
    "middle",
    "back",
  ]);

  useEffect(() => {
    if (onActiveCardChange) {
      const activeIndex = order.indexOf("front");
      onActiveCardChange(activeIndex);
    }
  }, [order, onActiveCardChange]);

  // Turn to the card a link asked for. Done while rendering (not in an effect) so it happens once per change.
  const [lastJump, setLastJump] = useState<number | null>(null);
  if (jumpTo != null && jumpTo !== lastJump && jumpTo >= 0 && jumpTo <= 2) {
    const next: ListOrderItem[] = ["back", "back", "back"];
    next[jumpTo] = "front";
    next[(jumpTo + 1) % 3] = "middle";
    setLastJump(jumpTo);
    setOrder(next);
  }

  const handleShuffle = (direction: "left" | "right") => {
    const orderCopy = [...order];
    if (direction === "left") {
      orderCopy.push(orderCopy.shift() as ListOrderItem);
    } else {
      orderCopy.unshift(orderCopy.pop() as ListOrderItem);
    }
    setOrder(orderCopy);
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center w-full min-h-[560px] text-slate-50 gap-6"
    >
      <div className="relative h-[450px] w-[350px]">
        <Card
          kind="story"
          title="Story"
          description="The story you tell about your business is the business."
          handleShuffle={handleShuffle}
          position={order[0]}
          revealLayout={hasEnteredView}
        />
        <Card
          kind="space"
          title="Space"
          description="Your environment shapes everything."
          handleShuffle={handleShuffle}
          position={order[1]}
          revealLayout={hasEnteredView}
        />
        <Card
          kind="system"
          title="System"
          description="Business systems multiply your best work."
          handleShuffle={handleShuffle}
          position={order[2]}
          revealLayout={hasEnteredView}
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => handleShuffle("right")}
          aria-label="Previous card"
          className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-colors hover:bg-foreground/10"
        >
          <FiArrowLeft className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => handleShuffle("left")}
          aria-label="Next card"
          className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-colors hover:bg-foreground/10"
        >
          <FiArrowRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
};

interface CardProps {
  handleShuffle: (direction: "left" | "right") => void;
  title: string;
  description: string;
  position: ListOrderItem;
  kind: CubeKind;
  revealLayout: boolean;
}

const Card = ({
  handleShuffle,
  title,
  description,
  position,
  kind,
  revealLayout,
}: CardProps) => {
  const mousePosRef = useRef(0);

  const onDragStart = (e: MouseEvent) => {
    mousePosRef.current = e.clientX;
  };

  const onDragEnd = (e: MouseEvent) => {
    const diff = mousePosRef.current - e.clientX;

    if (diff > 150) {
      handleShuffle("left");
    } else if (diff < -150) {
      handleShuffle("right");
    }

    mousePosRef.current = 0;
  };

  const onCardClick = () => {
    if (position === "middle") {
      handleShuffle("right");
    } else if (position === "back") {
      handleShuffle("left");
    }
  };

  const x =
    position === "front" ? "0%" : position === "middle" ? "-55%" : "55%";
  const rotateZ =
    position === "front" ? "0deg" : position === "middle" ? "-10deg" : "10deg";
  const zIndex = position === "front" ? "2" : position === "middle" ? "1" : "0";

  const draggable = position === "front";

  return (
    <motion.div
      style={{
        zIndex,
        transformOrigin: "center center",
      }}
      initial={{ x: "0%", rotate: "0deg" }}
      animate={
        revealLayout ? { rotate: rotateZ, x } : { x: "0%", rotate: "0deg" }
      }
      drag
      dragElastic={0.35}
      dragListener={draggable}
      dragConstraints={{
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onCardClick}
      transition={{
        duration: 0.35,
      }}
      className={`absolute inset-0 m-auto flex flex-col h-[450px] w-[350px] select-none items-center justify-center space-y-6 border-2 border-border bg-background/70 p-6 shadow-xl backdrop-blur-md ${
        draggable ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
      }`}
    >
      {/* The cutaway cube. The card in front has its cube open. */}
      <div
        className={`card-cube opens ${position === "front" ? "open" : ""} flex h-56 w-56 items-end justify-center pointer-events-none mb-2`}
      >
        <Cube kind={kind} px={230} entrance={false} />
      </div>
      <h3 className="text-center text-3xl font-semibold text-slate-100 font-clash-display">
        {title}
      </h3>
      <p className="text-center text-base text-slate-400 font-satoshi leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default ShuffleCards;
