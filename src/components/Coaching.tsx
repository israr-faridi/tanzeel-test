import Image from "next/image";

export default function CoachingCard() {
  return (
    <div className="w-[360px] rounded-[30px] bg-white p-5 shadow-2xl">

      <h4 className="mb-5 text-center font-medium text-gray-500">
        Live Coaching
      </h4>

      <Image
        src="/coaching.png"
        width={320}
        height={260}
        alt=""
        className="rounded-2xl"
        loading="eager"
      />

    </div>
  );
}