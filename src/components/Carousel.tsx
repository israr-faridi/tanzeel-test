import CoachingCard from "./Coaching";
import HiringCard from "./Hiring";
import ScheduleCard from "./Scheduling";

export default function Carousel() {
  return (
    <section className="relative overflow-hidden bg-[#f7fbff] py-24">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#d9ecff_0%,transparent_70%)] -mt-20" />

      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-8">

        <CoachingCard />

        <HiringCard />

        <ScheduleCard />

        <div className="opacity-20">
          <ScheduleCard />
        </div>

      </div>

      <div className="mt-10 flex justify-center gap-3">
        <button className="h-10 w-10 rounded-full border">‹</button>
        <button className="h-10 w-10 rounded-full border bg-white">❚❚</button>
        <button className="h-10 w-10 rounded-full border">›</button>
      </div>

    </section>
  );
}