import { Award, ShieldCheck, CalendarClock, Droplets } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const badges = [
  {
    icon: CalendarClock,
    label: `Serving Houston Since ${siteConfig.foundedYear}`,
  },
  {
    icon: Droplets,
    label: "Low Pressure, Damage-Free Process",
  },
  {
    icon: ShieldCheck,
    label: siteConfig.warranty.headline,
  },
  {
    icon: Award,
    label: "PWNA & RCIA Certified",
  },
];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {badges.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-5 text-center shadow-sm"
        >
          <Icon className="h-7 w-7 text-primary-600" aria-hidden="true" />
          <span className="text-sm font-semibold text-slate-700">{label}</span>
        </div>
      ))}
    </div>
  );
}
