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
  const framed = offer.id === "denplan";

  return (
    <div
      className={`relative isolate min-h-[14rem] w-full min-w-0 overflow-hidden ${framed ? "bg-white" : "bg-bg-deep/50"} ${className}`}
    >
      {offer.kind === "whitening" ? (
        <WhiteningSlider />
      ) : framed ? (
        <div className="absolute inset-0 flex items-center justify-center p-2.5 sm:p-[10px]">
          <div className="relative h-full w-full overflow-hidden rounded-[calc(1.5rem-10px)] bg-white lg:rounded-[calc(1.25rem-10px)]">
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
  );
}
