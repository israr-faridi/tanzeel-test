export default function ScheduleCard() {
  return (
    <div className="w-[250px] rounded-[30px] bg-white p-6 shadow-2xl">

      <h4 className="text-center font-medium text-gray-500">
        Scheduling
      </h4>

      <div className="mt-6 grid grid-cols-2 gap-3">

        <div className="rounded-xl bg-yellow-100 p-3 text-xs text-[#17223B]">
          Early birds
          <br />
          09:00 - 17:00
        </div>

        <div className="rounded-xl bg-yellow-100 p-3 text-xs text-[#17223B]">
          Afternoon
          <br />
          12:00 - 20:00
        </div>

        <div className="rounded-xl bg-green-100 p-3 text-xs text-[#17223B]">
          Morning
          <br />
          08:00 - 12:00
        </div>

        <div className="rounded-xl bg-red-100 p-3 text-xs text-[#17223B]">
          Day Off
        </div>

      </div>

    </div>
  );
}