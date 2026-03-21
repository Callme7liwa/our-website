import type { ReactNode } from "react";
import type { IndustryId } from "@/lib/content-types";

const cn = "h-6 w-6 text-volt/90";

function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M4 18V6M8 16V8M12 18v-6M16 14v-4M20 18V10"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M4 10h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path d="M8 10V8a4 4 0 0 1 8 0v2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function IconHealth() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M12 5v14M8 9h8"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <rect x="5" y="4" width="14" height="16" rx="3" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function IconTruck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M3 17h12v-6H8l-2-3H3v9Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M15 11h3l3 3v3h-3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="17.5" r="1.75" fill="currentColor" />
      <circle cx="17.5" cy="17.5" r="1.75" fill="currentColor" />
    </svg>
  );
}

function IconFactory() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M4 19V5l4-2v16M8 3l8 4v12l-8 4M16 7l4-2v14l-4 2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function IconCpu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M9 9h6M9 12h4M9 15h6"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path d="M12 19v2M8 21h8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M12 21s8-4 8-10V5l-8-3-8 3v6c0 6 8 10 8 10Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconTower() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M12 2v4M8 6h8M7 22h10M9 6v16M15 6v16M6 10h12M5 14h14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconFilm() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M7 5v14M17 5v14" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function IconBed() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path d="M3 12V20M21 12V20" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path
        d="M3 14h8v4H3M11 16h10v2H11"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBuilding() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M4 21h16M6 21V8l6-4 6 4v13M10 21v-4h4v4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconLeaf() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M12 21c6-4 8-10 8-16-6 0-10 3-12 7-2 4-1 9 4 9Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M12 21V10" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function IconCar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M5 17h14v-5l-2-4H7l-2 4v5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="17" r="1.5" fill="currentColor" />
      <circle cx="16.5" cy="17" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconLandmark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M3 21h18M5 21V10l7-5 7 5v11"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function IconBook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconScales() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M12 3v18M5 7l3 6h8l3-6M8 13h8"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconCrane() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M4 21h16M6 21V9l6-3 6 3v12"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M12 6V3M9 3h6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function IconFlask() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M10 2h4M9 8l-4 9a2 2 0 0 0 1.8 2.8h10.4a2 2 0 0 0 1.8-2.8l-4-9M9 8h6"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPlane() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cn} aria-hidden>
      <path
        d="M10 18h4M2 12h4l3-8 4 14 4-14 3 8h4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const byId: Record<IndustryId, ReactNode> = {
  finance: <IconChart />,
  retail: <IconCart />,
  healthcare: <IconHealth />,
  logistics: <IconTruck />,
  manufacturing: <IconFactory />,
  technology: <IconCpu />,
  energy: <IconBolt />,
  insurance: <IconShield />,
  telecom: <IconTower />,
  media: <IconFilm />,
  hospitality: <IconBed />,
  realestate: <IconBuilding />,
  agriculture: <IconLeaf />,
  automotive: <IconCar />,
  government: <IconLandmark />,
  education: <IconBook />,
  legal: <IconScales />,
  construction: <IconCrane />,
  pharma: <IconFlask />,
  aerospace: <IconPlane />,
};

export function IndustryIcon({ id }: { id: IndustryId }) {
  return byId[id] ?? <IconBuilding />;
}
