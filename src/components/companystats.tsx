import { Building2, Globe, Users } from "lucide-react";

export default function CompanyStats() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-6xl text-center">

        <h2 className="mx-auto max-w-3xl text-5xl font-bold text-slate-900">
          Preferred by Top Companies as their MegaHCM Partner
        </h2>

        <p className="mt-5 text-gray-500">
          Employee experience that scales as your organization scales
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-3">

          <div className="flex items-center justify-center gap-4">

            <Building2 className="h-12 w-12 text-red-500" />

            <div className="text-left">
              <h3 className="text-2xl font-bold">4000+</h3>
              <p>Customers</p>
            </div>

          </div>

          <div className="flex items-center justify-center gap-4">

            <Globe className="h-12 w-12 text-blue-500" />

            <div className="text-left">
              <h3 className="text-2xl font-bold">
                2.7 million
              </h3>

              <p>Employees</p>
            </div>

          </div>

          <div className="flex items-center justify-center gap-4">

            <Users className="h-12 w-12 text-purple-500" />

            <div className="text-left">
              <h3 className="text-2xl font-bold">
                20+
              </h3>

              <p>Countries</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}