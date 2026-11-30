import { Database, GitBranch, Workflow } from 'lucide-react';
import { FaJava } from 'react-icons/fa6';
import {
  SiGit,
  SiGithub,
  SiGooglesheets,
  SiMongodb,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
} from 'react-icons/si';
import type { TechIconKey } from '@/types/portfolio';
import { cn } from '@/utils/cn';

export interface TechIconProps {
  iconKey: TechIconKey;
  label?: string;
  className?: string;
}

function PowerBIIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="13" width="3.5" height="8" rx="1" fill="#C88A00" />
      <rect x="8.25" y="9" width="3.5" height="12" rx="1" fill="#E6AD10" />
      <rect x="13.5" y="5" width="3.5" height="16" rx="1" fill="#F2C811" />
      <rect x="18.75" y="3" width="2.25" height="18" rx="1" fill="#FCE15D" />
    </svg>
  );
}

function ExcelIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="3" width="13" height="18" rx="2" fill="#185C37" />
      <path d="M14 3h5a2 2 0 0 1 2 2v4h-7V3z" fill="#33C481" />
      <path d="M14 9h7v6h-7V9z" fill="#21A366" />
      <path d="M14 15h7v4a2 2 0 0 1-2 2h-5v-6z" fill="#107C41" />
      <rect x="2.5" y="6" width="11.5" height="12" rx="2" fill="#107C41" />
      <path
        d="M5.75 9.25 10.75 14.75M10.75 9.25 5.75 14.75"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TableauIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2.5v4.5M9.75 4.75h4.5" stroke="#E97627" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 17v4.5M9.75 19.25h4.5" stroke="#4E79A7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4.75 9.75v4.5M2.5 12h4.5" stroke="#59A14F" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M19.25 9.75v4.5M17 12h4.5" stroke="#76B7B2" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 8.5v7M8.5 12h7" stroke="#E97627" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function MatplotlibIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.85" />
      <circle cx="12" cy="12" r="5" stroke="#7C83FF" strokeWidth="1.2" strokeOpacity="0.65" />
      <path d="M12 12 12 3.5A8.5 8.5 0 0 1 19.3 7.7Z" fill="#E97627" fillOpacity="0.85" />
      <path d="M12 12 19.3 16.2A8.5 8.5 0 0 1 12 20.5Z" fill="#38BDF8" fillOpacity="0.85" />
      <path d="M12 12 5.2 17A8.5 8.5 0 0 1 4.8 7.5Z" fill="#7C83FF" fillOpacity="0.85" />
    </svg>
  );
}

function SeabornIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 16.5C6.5 16.5 7.5 6.5 12 6.5C16.5 6.5 17.5 16.5 21 16.5"
        stroke="#38BDF8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M3 18.5C7 18.5 9 10.5 13 10.5C17 10.5 18 18.5 21 18.5"
        stroke="#7C83FF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line x1="3" y1="20" x2="21" y2="20" stroke="#B8C2D6" strokeWidth="1.2" strokeOpacity="0.5" />
    </svg>
  );
}

function DaxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 17c1.8 0 2.5-2.2 3.2-5l1.1-4.5c.6-2.4 1.6-3.5 3.3-3.5 1.1 0 1.9.5 2.4 1.2"
        stroke="#F2C811"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M7.5 11h5.5" stroke="#F2C811" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m14.5 12.5 4.5 5m0-5-4.5 5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function TechIcon({ iconKey, label, className }: TechIconProps) {
  const baseClass = cn('h-5 w-5 shrink-0', className);

  const renderIcon = () => {
    switch (iconKey) {
      case 'python':
        return <SiPython className={cn(baseClass, 'text-[#3776AB]')} aria-hidden="true" />;
      case 'java':
        return <FaJava className={cn(baseClass, 'text-[#F89820]')} aria-hidden="true" />;
      case 'pandas':
        return <SiPandas className={cn(baseClass, 'text-[#A78BFA]')} aria-hidden="true" />;
      case 'numpy':
        return <SiNumpy className={cn(baseClass, 'text-[#4DABCF]')} aria-hidden="true" />;
      case 'sql':
        return <Database className={cn(baseClass, 'text-[#38BDF8]')} aria-hidden="true" />;
      case 'excel':
        return <ExcelIcon className={baseClass} />;
      case 'google-sheets':
        return <SiGooglesheets className={cn(baseClass, 'text-[#34A853]')} aria-hidden="true" />;
      case 'power-bi':
        return <PowerBIIcon className={baseClass} />;
      case 'tableau':
        return <TableauIcon className={baseClass} />;
      case 'matplotlib':
        return <MatplotlibIcon className={baseClass} />;
      case 'seaborn':
        return <SeabornIcon className={baseClass} />;
      case 'mysql':
        return <SiMysql className={cn(baseClass, 'text-[#4479A1]')} aria-hidden="true" />;
      case 'postgresql':
        return <SiPostgresql className={cn(baseClass, 'text-[#5C89E8]')} aria-hidden="true" />;
      case 'mongodb':
        return <SiMongodb className={cn(baseClass, 'text-[#47A248]')} aria-hidden="true" />;
      case 'git':
        return <SiGit className={cn(baseClass, 'text-[#F05032]')} aria-hidden="true" />;
      case 'github':
        return <SiGithub className={cn(baseClass, 'text-[#F8FAFC]')} aria-hidden="true" />;
      case 'power-query':
        return <Workflow className={cn(baseClass, 'text-[#F2C811]')} aria-hidden="true" />;
      case 'dax':
        return <DaxIcon className={baseClass} />;
      default:
        return <GitBranch className={cn(baseClass, 'text-[#7C83FF]')} aria-hidden="true" />;
    }
  };

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {renderIcon()}
    </span>
  );
}
