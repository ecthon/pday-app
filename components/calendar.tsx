'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import Calendar03Icon from '@hugeicons/core-free-icons/Calendar03Icon';

const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

type CalendarEvent = {
  title: string;
  paid: boolean;
};

type CalendarProps = {
  year: number;
  month: number;
  selectedDay: number;
  paymentsByDay: Map<number, CalendarEvent[]>;
  onDaySelect: (day: number) => void;
};

export function Calendar({
  year,
  month,
  selectedDay,
  paymentsByDay,
  onDaySelect,
}: CalendarProps) {
  const today = new Date();
  const monthName = new Date(year, month).toLocaleString('pt-BR', { month: 'long' });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthStartWeekday = new Date(year, month, 1).getDay();

  return (
    <section className="w-full rounded-[1.75rem] bg-white p-4 shadow-sm ring-1 ring-zinc-100">
        <div className="mb-4 flex items-center space-x-2">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-indigo-50">
            <HugeiconsIcon icon={Calendar03Icon} size={20} strokeWidth={2} className="text-indigo-500" />
          </div>
          <h2 className="text-xl font-bold capitalize leading-tight tracking-tight text-zinc-900">
            <span>{monthName.toUpperCase()}</span> <span className="text-zinc-400">{year}</span>
          </h2>
        </div>

        <div className="grid w-full grid-cols-7 gap-1">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="flex h-8 items-center justify-center text-[11px] font-semibold uppercase tracking-wide text-zinc-400"
            >
              {day}
            </div>
          ))}

          {Array.from({ length: monthStartWeekday }).map((_, index) => (
            <div
              key={`blank-${index}`}
              className="aspect-square"
            />
          ))}

          {Array.from({ length: daysInMonth }).map((_, index) => {
            const dayNumber = index + 1;
            const dayEvents = paymentsByDay.get(dayNumber) ?? [];
            const hasPayment = dayEvents.length > 0;
            const isDayFullyPaid = hasPayment && dayEvents.every((event) => event.paid);
            const isToday = dayNumber === today.getDate() && month === today.getMonth() && year === today.getFullYear();

            return (
              <button
                key={dayNumber}
                type="button"
                onClick={() => onDaySelect(dayNumber)}
                aria-pressed={selectedDay === dayNumber}
                className={`flex aspect-square min-h-11 flex-col items-center justify-center rounded-2xl text-sm font-semibold transition active:scale-95 ${isDayFullyPaid ? 'bg-emerald-400 text-white shadow-sm shadow-emerald-400/40' : hasPayment ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/40' : 'bg-zinc-50 text-zinc-700 hover:bg-zinc-100'} ${selectedDay === dayNumber ? 'ring-2 ring-indigo-950 ring-offset-2' : ''}`}
              >
                <span>{dayNumber}</span>
                {isToday ? <span className="mt-0.5 size-1.5 rounded-full bg-current opacity-80" /> : <span className="mt-0.5 size-1.5" />}
              </button>
            );
          })}
        </div>
    </section>
  );
}