import Image from "next/image";
import Link from "next/link";
import { Card } from "@modules/common/components/ui/card";
import Divider from "@modules/common/components/divider";
import ZellePayment from "./zelle-payment";

const PaymentsContainer = () => {
  return (
    <section
      id="payment-options"
      aria-labelledby="payment-options-heading"
      className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 font-sans text-base leading-relaxed text-stone-800 sm:px-6"
    >
      <div>
        <h1
          id="payment-options-heading"
          className="font-serif text-2xl font-bold text-cyan-950 sm:text-3xl md:text-4xl"
        >
          Choose your payment type
        </h1>
        <Divider />
      </div>

      {/* PayPal Giving Fund */}
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
          Donate using PayPal Giving Fund (requires a PayPal account) and 100%
          of your donation goes to the Temple.
        </p>

        <Link
          href="https://www.paypal.com/US/fundraiser/charity/1269532"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Donate through PayPal Giving Fund (opens in a new tab)"
          className="group block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950 sm:w-72"
        >
          <Card className="flex min-h-14 w-full items-center justify-center bg-yellow-300 p-3 transition-colors group-hover:bg-yellow-400">
            <div className="relative h-10 w-32">
              <Image
                alt="PayPal"
                src="/icons/paypal.png"
                sizes="128px"
                className="object-contain"
                fill
              />
            </div>
          </Card>
        </Link>
      </div>

      {/* Debit / Credit Cards via PayPal */}
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
          If you prefer to donate without logging into PayPal or if you do not
          have a PayPal account, use the card option below. After a small
          credit/debit card processing fee, the rest of your donation goes to the
          Temple.
        </p>

        <span className="text-sm font-semibold text-stone-900 sm:text-base">
          Donate using Debit / Credit Cards:
        </span>

        <Link
          href="https://www.paypal.com/donate/?hosted_button_id=ZPJQND4F58NHE"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Donate using Debit or Credit Card via PayPal (opens in a new tab)"
          className="group block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-950 sm:w-72"
        >
          <Card className="flex min-h-14 w-full items-center justify-center bg-yellow-300 p-3 transition-colors group-hover:bg-yellow-400">
            <div className="flex w-full max-w-45 items-center justify-center gap-3">
              <div className="relative h-8 w-14 shrink-0">
                <Image
                  alt="American Express"
                  src="/icons/003-american express.svg"
                  sizes="56px"
                  className="object-contain"
                  fill
                />
              </div>
              <div className="relative h-8 w-12 shrink-0">
                <Image
                  alt="Mastercard"
                  src="/icons/master-card.png"
                  sizes="48px"
                  className="object-contain"
                  fill
                />
              </div>
              <div className="relative h-8 w-12 shrink-0">
                <Image
                  alt="Visa"
                  src="/icons/visa.png"
                  sizes="48px"
                  className="object-contain"
                  fill
                />
              </div>
            </div>
          </Card>
        </Link>
      </div>

      {/* Zelle */}
      <ZellePayment />
    </section>
  );
};

export default PaymentsContainer;