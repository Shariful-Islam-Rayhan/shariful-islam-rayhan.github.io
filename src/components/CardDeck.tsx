import React, { useMemo, useRef, useState } from 'react';
import { Star, Quote, Check, ArrowRight, RotateCw } from 'lucide-react';
import { TESTIMONIALS, PRICING_PLANS, PERSONAL_INFO } from '../data/portfolioData';

type DeckCategory = 'all' | 'photos' | 'reviews' | 'pricing';

interface DeckCard {
  id: string;
  category: 'photos' | 'reviews' | 'pricing';
  render: () => React.ReactNode;
}

export const CardDeck: React.FC = () => {
  const [filter, setFilter] = useState<DeckCategory>('all');
  const [order, setOrder] = useState<string[]>([]);
  const [dragOffset, setDragOffset] = useState(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);

  const allCards = useMemo<DeckCard[]>(() => {
    const photoCards: DeckCard[] = [
      {
        id: 'photo-dubai',
        category: 'photos',
        render: () => (
          <div className="w-full h-full flex flex-col">
            <div className="flex-1 overflow-hidden rounded-xl bg-black/5">
              <img
                src="/Rayhan.jpg"
                alt="Shariful Islam Rayhan in Dubai"
                className="w-full h-full object-cover object-top"
                draggable={false}
              />
            </div>
            <div className="pt-3 px-1 flex items-center justify-between text-xs">
              <span className="font-bold text-[#1c1c1c]">Shariful Islam Rayhan</span>
              <span className="text-black/50">Dubai, UAE</span>
            </div>
          </div>
        ),
      },
      {
        id: 'photo-outdoor',
        category: 'photos',
        render: () => (
          <div className="w-full h-full flex flex-col">
            <div className="flex-1 overflow-hidden rounded-xl bg-black/5">
              <img
                src="/og-preview.jpg"
                alt="Shariful Islam Rayhan Portrait"
                className="w-full h-full object-cover object-center"
                draggable={false}
              />
            </div>
            <div className="pt-3 px-1 flex items-center justify-between text-xs">
              <span className="font-bold text-[#1c1c1c]">3-in-1 Specialist</span>
              <span className="text-black/50">Dev • Net • Sys</span>
            </div>
          </div>
        ),
      },
    ];

    const reviewCards: DeckCard[] = TESTIMONIALS.slice(0, 4).map((rev) => ({
      id: `rev-${rev.id}`,
      category: 'reviews',
      render: () => (
        <div className="w-full h-full flex flex-col justify-between p-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-black/5 text-[10px] font-bold uppercase tracking-wider text-black/65">
                Client Review
              </span>
              <div className="flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>
            <Quote className="w-5 h-5 text-black/20 mb-2" />
            <p className="text-xs sm:text-[13px] leading-relaxed text-black/80 line-clamp-7">
              "{rev.review}"
            </p>
          </div>
          <div className="border-t border-black/10 pt-3 mt-2">
            <div className="font-bold text-sm text-[#1c1c1c]">{rev.clientName}</div>
            <div className="text-[11px] text-black/55">
              {rev.clientRole}, {rev.company}
            </div>
            <div className="text-[10px] text-black/40 mt-0.5">{rev.location}</div>
          </div>
        </div>
      ),
    }));

    const pricingCards: DeckCard[] = PRICING_PLANS.map((plan) => ({
      id: `plan-${plan.id}`,
      category: 'pricing',
      render: () => (
        <div className="w-full h-full flex flex-col justify-between p-1">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#1c1c1c] text-white text-[10px] font-bold uppercase tracking-wider">
                {plan.popular ? 'Most Popular' : 'Service Plan'}
              </span>
              <span className="text-[11px] text-black/50 font-semibold">{plan.deliveryTime}</span>
            </div>
            <h4 className="font-bold text-lg text-[#1c1c1c]">{plan.name}</h4>
            <div className="text-2xl font-bold text-[#1c1c1c] mt-0.5">
              {plan.currency} {plan.price.toLocaleString()}
            </div>
            <ul className="mt-3 space-y-1.5">
              {plan.features.slice(0, 4).map((f) => (
                <li key={f} className="text-[11px] leading-snug text-black/75 flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#1c1c1c] shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-2 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-[#1c1c1c] text-white text-xs font-bold hover:bg-black/85 transition-colors"
          >
            <span>Book via WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      ),
    }));

    // Interleave nicely so the first swipe reveals photo -> review -> pricing -> review...
    return [
      photoCards[0],
      reviewCards[0],
      pricingCards[1],
      photoCards[1],
      reviewCards[1],
      pricingCards[0],
      reviewCards[2],
      pricingCards[2],
    ];
  }, []);

  const visibleCards = useMemo(() => {
    const filtered = filter === 'all' ? allCards : allCards.filter((c) => c.category === filter);
    if (order.length === 0) return filtered;
    const map = new Map<string, DeckCard>(filtered.map((c) => [c.id, c]));
    const ordered: DeckCard[] = [];
    for (const id of order) {
      const card = map.get(id);
      if (card) ordered.push(card);
    }
    for (const c of filtered) {
      if (!order.includes(c.id)) ordered.push(c);
    }
    return ordered;
  }, [allCards, filter, order]);

  const cycleTopCard = () => {
    if (visibleCards.length <= 1) return;
    const [top, ...rest] = visibleCards;
    setOrder([...rest.map((c) => c.id), top.id]);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    startXRef.current = e.clientX;
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    setDragOffset(e.clientX - startXRef.current);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (Math.abs(dragOffset) > 45) {
      cycleTopCard();
    }
    setDragOffset(0);
  };

  return (
    <div className="flex flex-col items-center lg:items-start gap-4">
      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(['all', 'reviews', 'pricing', 'photos'] as DeckCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setFilter(cat);
              setOrder([]);
            }}
            className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
              filter === cat
                ? 'bg-[#1c1c1c] text-white'
                : 'bg-black/5 text-black/60 hover:bg-black/10 hover:text-[#1c1c1c]'
            }`}
          >
            {cat}
          </button>
        ))}
        <button
          type="button"
          onClick={cycleTopCard}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-black/10 text-xs font-bold text-black/70 hover:text-[#1c1c1c] transition-colors cursor-pointer"
          title="Next card"
        >
          <RotateCw className="w-3 h-3" />
          <span>Next</span>
        </button>
      </div>

      {/* Draggable fanned stack */}
      <div
        className="relative w-[250px] sm:w-[275px] aspect-[5/7] select-none touch-pan-y cursor-grab active:cursor-grabbing mt-2 ml-4 sm:ml-6"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {visibleCards.map((card, i) => {
          const isTop = i === 0;
          const fanX = Math.min(i, 4) * -10;
          const fanY = Math.min(i, 4) * -6;
          const fanRot = Math.min(i, 4) * -2.6;
          const x = isTop ? dragOffset : fanX;
          const rot = isTop ? dragOffset * 0.04 : fanRot;

          return (
            <div
              key={card.id}
              onClick={() => {
                if (isTop && Math.abs(dragOffset) < 6) cycleTopCard();
              }}
              style={{
                zIndex: visibleCards.length - i,
                transform: `translate3d(${x}px, ${isTop ? 0 : fanY}px, 0) rotate(${rot}deg)`,
                transition: isTop && draggingRef.current ? 'none' : 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute inset-0 bg-white rounded-2xl p-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.11)] border border-black/10"
            >
              {card.render()}
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-black/45 font-medium">
        Drag or tap card to flip &bull; {visibleCards.length} cards
      </p>
    </div>
  );
};
