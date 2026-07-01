import Image from "next/image";

export default function HiringCard() {
  return (
    <div className="w-[300px] rounded-[30px] bg-white p-6 shadow-2xl">

      <h4 className="text-center font-medium text-gray-500">
        Smart Hiring
      </h4>

       <Image
              src="/hiring.png"
              width={220}
              height={260}
              alt=""
              className="rounded-2xl"
              loading="eager"
            />
    </div>
  );
}