import Image from "next/image";
import { Card } from "@modules/common/components/ui/card";

export default function ZellePayment() {
  return (
    <Card className="flex w-full flex-col gap-3 rounded-xl p-4 sm:max-w-md sm:p-5">
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded-md bg-purple-800">
          <Image
            alt="Zelle"
            src="/icons/zelle.png"
            sizes="64px"
            className="object-contain p-1"
            fill
          />
        </div>
        <h2 className="text-lg font-semibold text-stone-900 sm:text-xl">
          Zelle Payments
        </h2>
      </div>

      <div className="space-y-1.5">
        <p className="text-sm text-stone-700 sm:text-base">
          You can send donations via Zelle to:
        </p>
        <p className="text-base font-bold text-purple-800 sm:text-lg">
          Phone Number:{" "}
          <a
            href="tel:+19252097637"
            className="underline decoration-purple-400 underline-offset-4 hover:text-purple-950 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-800"
          >
            925-209-7637
          </a>
        </p>
        <p className="text-xs text-stone-600 sm:text-sm">
          Please include your name and donation purpose in the notes when
          sending.
        </p>
      </div>
    </Card>
  );
}