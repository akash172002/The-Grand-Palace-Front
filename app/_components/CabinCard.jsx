import { UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

function CabinCard({ cabin }) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;

  return (
    <div className="flex border border-primary-800 rounded-lg overflow-hidden">
      <div className="relative w-1/2 h-64">
        <Image
          src={image}
          alt={`Cabin ${name}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="flex-grow bg-primary-950">
        <div className="pt-5 pb-4 px-6">
          <h3 className="text-accent-500 font-semibold text-2xl mb-3">
            Cabin {name}
          </h3>

          <div className="flex gap-3 items-center mb-2">
            <UsersIcon className="h-5 w-5 text-primary-600" />
            <p className="text-lg text-primary-200">
              For up to <span className="font-bold">{maxCapacity}</span> guests
            </p>
          </div>

          <p className="flex gap-3 justify-end items-baseline text-primary-200">
            {discount > 0 ? (
              <>
                <span className="text-3xl font-[350] text-white">
                  ₹{regularPrice - discount}
                </span>
                <span className="line-through font-semibold text-primary-600">
                  ₹{regularPrice}
                </span>
              </>
            ) : (
              <span className="text-3xl font-[350] text-white">
                ₹{regularPrice}
              </span>
            )}
            <span className="ml-1 text-sm">/ night</span>
          </p>
        </div>

        <div className="border-t border-primary-800 text-right">
          <Link
            href={`/cabins/${id}`}
            className="inline-block py-4 px-6 border-l border-primary-800 hover:bg-accent-600 transition-all hover:text-primary-900"
          >
            Details & reservation &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CabinCard;
