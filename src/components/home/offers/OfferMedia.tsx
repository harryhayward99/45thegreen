import Image from "next/image";
import { WhiteningSlider } from "@/components/home/offers/WhiteningSlider";
import type { Offer } from "@/components/home/offers/offersData";

export function OfferMedia({
  offer,
  className = "",
}: {
  offer: Offer;
  className?: string;
}) {
  const contain = offer.id === "denplan";

  return (
    <div
      className={`relative isolate flex min-h-[14rem] w-full min-w-0 items-stretch bg-[#f0f3f1] p-3 sm:p-3.5 ${className}`}
    >
      <div className="relative min-h-[13rem] w-full flex-1 overflow-hidden rounded-lg border border-[#d4d8d5] bg-bg-deep/40 sm:rounded-xl">
        {offer.kind === "whitening" ? (
          <WhiteningSlider />
        ) : contain ? (
          <div className="absolute inset-0 bg-white p-2 sm:p-2.5">
            <div className="relative h-full w-full overflow-hidden rounded-md bg-white sm:rounded-lg">
              <Image
                src={offer.image}
                alt={offer.imageAlt}
                fill
                className="object-contain object-center"
                sizes="(min-width: 1024px) 48vw, 100vw"
                priority
              />
            </div>
          </div>
        ) : (
          <Image
            src={offer.image}
            alt={offer.imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 48vw, 100vw"
            priority
          />
        )}
      </div>
    </div>
  );
}
