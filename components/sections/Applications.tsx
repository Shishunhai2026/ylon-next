import Link from 'next/link';
import Section from '@/components/ui/Section';
import { Application } from '@/data/applications';

interface ApplicationsProps {
  applications: Application[];
}

export default function Applications({ applications }: ApplicationsProps) {
  return (
    <Section
      label="Отрасли"
      title="Где применяются наши молнии"
      subtitle="Герметичные молнии YILON используются в самых требовательных сферах"
      variant="dark"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {applications.map((app) => (
          <Link
            key={app.slug}
            href={`/resheniya/${app.slug}`}
            className="bg-white/5 border border-white/10 rounded-xl p-6 transition-all duration-300 hover:bg-white/10 hover:border-orange-500 hover:-translate-y-1 no-underline group"
          >
            <div className="text-4xl mb-4">{app.icon}</div>
            <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-orange-400 transition-colors">
              {app.name}
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              {app.description}
            </p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
