import { HugeiconsIcon } from '@hugeicons/react';
import { LogoutIcon } from '@hugeicons/core-free-icons';

export function Header() {
  return (
    <header className="sticky top-0 z-40 flex w-full items-center justify-between bg-indigo-50/80 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-xl">
      <div className="flex w-full items-center gap-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-indigo-500 text-white shadow-md shadow-indigo-500/30">
          <p className="font-semibold">EB</p>
        </div>
        <div className="flex items-start justify-center gap-1">
          <p className="text-sm text-zinc-500">Olá,</p>
          <h1 className="text-base font-bold tracking-tight text-zinc-900">Ecthon!</h1>
        </div>
      </div>
      {/* <button className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
        <HugeiconsIcon icon={LogoutIcon} size={20} strokeWidth={2} className="text-zinc-400" />
      </button> */}
    </header>
  );
}