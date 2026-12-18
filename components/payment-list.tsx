'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import CheckmarkSquare02Icon from '@hugeicons/core-free-icons/CheckmarkSquare02Icon';
import SquareIcon from '@hugeicons/core-free-icons/SquareIcon';

export type PaymentEvent = {
    title: string;
    paid: boolean;
};

type PaymentListProps = {
    events: PaymentEvent[];
    onTogglePaid: (eventIndex: number) => void;
};

export function PaymentList({ events, onTogglePaid }: PaymentListProps) {
    if (events.length === 0) {
        return (
            <p className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/60 px-4 py-6 text-center text-sm text-zinc-400">
                Não há compromissos registrados para este dia.
            </p>
        );
    }

    return (
        <ul className="flex flex-col gap-2">
            {events.map((event, index) => (
                <li key={`${event.title}-${index}`} className={`flex min-h-12 items-center justify-between gap-3 rounded-2xl px-4 py-2.5 ring-1 transition ${event.paid ? 'bg-emerald-50/50 ring-emerald-100/70' : 'bg-zinc-50 ring-zinc-100'}`}>
                    <p className={`text-[15px] font-medium leading-5 ${event.paid ? 'text-zinc-400 line-through' : 'text-zinc-900'}`}>{event.title}</p>
                    <button
                        type="button"
                        onClick={() => onTogglePaid(index)}
                        aria-pressed={event.paid}
                        className="flex size-11 shrink-0 items-center justify-center rounded-full transition active:scale-95"
                    >
                        {event.paid
                            ? <HugeiconsIcon icon={CheckmarkSquare02Icon} size={24} strokeWidth={2} className="text-emerald-500" />
                            : <HugeiconsIcon icon={SquareIcon} size={24} strokeWidth={1.5} className="text-zinc-300" />
                        }
                    </button>
                </li>
            ))}
        </ul>
    );
}