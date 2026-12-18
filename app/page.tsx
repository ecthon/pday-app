'use client'

import { useState } from 'react'
import { Calendar } from '@/components/calendar';
import { PaymentList } from '@/components/payment-list';
import { AddPaymentDialog } from '@/components/add-payment-dialog';
import { getPaymentDayForMonth } from '@/lib/utils';

const billsPaymentDates = [
  {
    day: 7,
    events: [
      { title: 'Internet TIM', paid: false },
    ],
  },
  {
    day: 8,
    events: [
      { title: 'Claro Ecthon', paid: false },
      { title: 'MRV', paid: false },
    ],
  },
  {
    day: 10,
    events: [
      { title: 'Itaú', paid: false },
    ],
  },
  {
    day: 15,
    events: [
      { title: 'Habitação', paid: false },
    ],
  },
  {
    day: 17,
    events: [
      { title: 'Cartão Carrefour', paid: false },
    ],
  },
  {
    day: 18,
    events: [
      { title: 'Cartão Inter', paid: false },
    ],
  },
  {
    day: 19,
    events: [
      { title: 'Cartão Nubank', paid: false },
    ],
  },
  {
    day: 20,
    events: [
      { title: 'Claro Cacá', paid: false },
    ],
  },
  {
    day: 25,
    events: [
      { title: 'Cartão Amazon', paid: false },
    ],
  },
]; // Example bill payment dates

export default function Home() {
  const [bills, setBills] = useState(billsPaymentDates);
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const selectedWeekday = new Date(year, month, selectedDay).toLocaleString('pt-BR', { weekday: 'long' });
  const paymentsByDay = bills.reduce((payments, bill) => {
    const paymentDay = getPaymentDayForMonth(bill.day, year, month);
    const existingEvents = payments.get(paymentDay) ?? [];
    payments.set(paymentDay, [...existingEvents, ...bill.events]);
    return payments;
  }, new Map<number, typeof bills[number]['events']>());
  const selectedEvents = bills
    .filter((bill) => getPaymentDayForMonth(bill.day, year, month) === selectedDay)
    .flatMap((bill) => bill.events);

  const toggleBillPaid = (day: number, eventIndex: number) => {
    setBills((currentBills) => {
      let matchingEventIndex = 0;

      return currentBills.map((bill) => {
        if (getPaymentDayForMonth(bill.day, year, month) !== day) return bill;

        const updatedEvents = bill.events.map((event) => {
          const isSelectedEvent = matchingEventIndex === eventIndex;
          matchingEventIndex += 1;
          return isSelectedEvent ? { ...event, paid: !event.paid } : event;
        });

        return { ...bill, events: updatedEvents };
      });
    });
  };

  const addEvent = (title: string) => {
    setBills((currentBills) => {
      const selectedBill = currentBills.find(
        (bill) => getPaymentDayForMonth(bill.day, year, month) === selectedDay,
      );

      if (selectedBill) {
        return currentBills.map((bill) => (
          bill === selectedBill
            ? { ...bill, events: [...bill.events, { title, paid: false }] }
            : bill
        ));
      }

      return [...currentBills, { day: selectedDay, events: [{ title, paid: false }] }];
    });

    setIsAddDialogOpen(false);
  };

  return (
    <main className="flex w-full flex-1 flex-col gap-3 px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-1">
      <Calendar
        year={year}
        month={month}
        selectedDay={selectedDay}
        paymentsByDay={paymentsByDay}
        onDaySelect={setSelectedDay}
      />

      <section className="w-full rounded-[1.75rem] bg-white p-4 shadow-sm ring-1 ring-zinc-100">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex w-full items-center justify-between gap-2 rounded-3xl bg-indigo-50 px-4 py-3">
            <p className="text-3xl font-bold leading-none tracking-tight text-indigo-950">{selectedDay}</p>
            <p className="flex-1 text-sm font-medium capitalize text-indigo-900/70">{selectedWeekday}</p>
            <AddPaymentDialog
              open={isAddDialogOpen}
              selectedDay={selectedDay}
              onOpenChange={setIsAddDialogOpen}
              onAdd={addEvent}
            />
          </div>
        </div>

        <PaymentList
          events={selectedEvents}
          onTogglePaid={(eventIndex) => toggleBillPaid(selectedDay, eventIndex)}
        />
      </section>
    </main>
  );
}
