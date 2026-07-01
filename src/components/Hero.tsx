// components/Hero.tsx

export default function Hero() {
    return (
        <section className="relative overflow-hidden">

            {/* Background */}

            <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white" />

            <div className="absolute top-32 left-1/2 -translate-x-1/2 h-[850px] w-[850px] rounded-full bg-[#69b9ff] blur-[180px] opacity-25" />
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-sky-200 blur-[180px] opacity-30"></div>

            <div className="relative max-w-7xl mx-auto px-6 pt-40 pb-24">

                <div className="max-w-3xl mx-auto text-center">

                    <h1 className="text-6xl font-bold leading-tight tracking-tight text-[#17223B]">
                        The business software to
                        <br />
                        manage your whole team
                    </h1>

                    <p className="mt-8 text-gray-500 text-lg leading-8">
                        Time, talent, finance and payroll processes unified and
                        automated. AI handles the paperwork, you handle the people.
                    </p>

                    {/* Email */}

                    <div className="mt-12 flex justify-center">

                        <div className="bg-white rounded-full shadow-xl flex overflow-hidden border border-gray-100 w-full max-w-xl">

                            <input
                                type="email"
                                placeholder="Work email address"
                                className="flex-1 px-6 py-5 outline-none text-gray-500"
                            />

                            <button className="bg-[#1489FF] hover:bg-blue-600 text-white px-10 font-semibold">
                                Start for free
                            </button>

                        </div>

                    </div>

                </div>

                {/* Dashboard */}

                <div className="mt-20 flex justify-center">

                    <img
                        src="/hero-dashboard.png"
                        alt=""
                        className="w-full max-w-6xl"
                    />

                </div>

            </div>
        </section>
    );
}