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
      className={`relative overflow-hidden ${framed ? "bg-white" : "bg-bg-deep/50"} ${className}`}
    >
      {offer.kind === "whitening" ? (
        <WhiteningSlider />
      ) : framed ? (
        <div className="absolute inset-[10px] overflow-hidden rounded-[calc(1.5rem-10px)] lg:rounded-[calc(1.25rem-10px)]">
          <Image
            src={offer.image}
            alt={offer.imageAlt}
            fill
            className="object-contain object-center"
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
        </div>
      ) : (
        <Image
          src={offer.image}
          alt={offer.imageAlt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 48vw, 100vw"
        />
      )}
    </div>
  );
}
