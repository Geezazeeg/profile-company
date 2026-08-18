import type { ReactNode, SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

export type IconType = (props: IconProps) => JSX.Element;

function createIcon(children: ReactNode) {
  return function Icon({ ...props }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {children}
      </svg>
    );
  };
}

export const Zap = createIcon(
  <>
    <path d={"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"} />
  </>
);

export const Wrench = createIcon(
  <>
    <path d={"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"} />
  </>
);

export const SearchCheck = createIcon(
  <>
    <path d={"m8 11 2 2 4-4"} />
    <circle cx={"11"} cy={"11"} r={"8"} />
    <path d={"m21 21-4.3-4.3"} />
  </>
);

export const CircuitBoard = createIcon(
  <>
    <rect width={"18"} height={"18"} x={"3"} y={"3"} rx={"2"} />
    <path d={"M11 9h4a2 2 0 0 0 2-2V3"} />
    <circle cx={"9"} cy={"9"} r={"2"} />
    <path d={"M7 21v-4a2 2 0 0 1 2-2h4"} />
    <circle cx={"15"} cy={"15"} r={"2"} />
  </>
);

export const Cog = createIcon(
  <>
    <path d={"M11 10.27 7 3.34"} />
    <path d={"m11 13.73-4 6.93"} />
    <path d={"M12 22v-2"} />
    <path d={"M12 2v2"} />
    <path d={"M14 12h8"} />
    <path d={"m17 20.66-1-1.73"} />
    <path d={"m17 3.34-1 1.73"} />
    <path d={"M2 12h2"} />
    <path d={"m20.66 17-1.73-1"} />
    <path d={"m20.66 7-1.73 1"} />
    <path d={"m3.34 17 1.73-1"} />
    <path d={"m3.34 7 1.73 1"} />
    <circle cx={"12"} cy={"12"} r={"2"} />
    <circle cx={"12"} cy={"12"} r={"8"} />
  </>
);

export const Fan = createIcon(
  <>
    <path d={"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"} />
    <path d={"M12 12v.01"} />
  </>
);

export const Droplets = createIcon(
  <>
    <path d={"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"} />
    <path d={"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"} />
  </>
);

export const CalendarClock = createIcon(
  <>
    <path d={"M16 14v2.2l1.6 1"} />
    <path d={"M16 2v3"} />
    <path d={"M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338"} />
    <path d={"M3 9h5.859"} />
    <path d={"M8 2v3"} />
    <circle cx={"16"} cy={"16"} r={"6"} />
  </>
);

export const ShieldCheck = createIcon(
  <>
    <path d={"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"} />
    <path d={"m9 12 2 2 4-4"} />
  </>
);

export const Users = createIcon(
  <>
    <path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
    <path d={"M16 3.128a4 4 0 0 1 0 7.744"} />
    <path d={"M22 21v-2a4 4 0 0 0-3-3.87"} />
    <circle cx={"9"} cy={"7"} r={"4"} />
  </>
);

export const BadgeCheck = createIcon(
  <>
    <path d={"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"} />
    <path d={"m9 12 2 2 4-4"} />
  </>
);

export const Headphones = createIcon(
  <>
    <path d={"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"} />
  </>
);

export const Lightbulb = createIcon(
  <>
    <path d={"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"} />
    <path d={"M9 18h6"} />
    <path d={"M10 22h4"} />
  </>
);

export const Target = createIcon(
  <>
    <circle cx={"12"} cy={"12"} r={"10"} />
    <circle cx={"12"} cy={"12"} r={"6"} />
    <circle cx={"12"} cy={"12"} r={"2"} />
  </>
);

export const Factory = createIcon(
  <>
    <path d={"M12 16h.01"} />
    <path d={"M16 16h.01"} />
    <path d={"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"} />
    <path d={"M8 16h.01"} />
  </>
);

export const Building2 = createIcon(
  <>
    <path d={"M10 12h4"} />
    <path d={"M10 8h4"} />
    <path d={"M14 21v-3a2 2 0 0 0-4 0v3"} />
    <path d={"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"} />
    <path d={"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"} />
  </>
);

export const HardHat = createIcon(
  <>
    <path d={"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"} />
    <path d={"M14 6a6 6 0 0 1 6 6v3"} />
    <path d={"M4 15v-3a6 6 0 0 1 6-6"} />
    <rect x={"2"} y={"15"} width={"20"} height={"4"} rx={"1"} />
  </>
);

export const Home = createIcon(
  <>
    <path d={"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"} />
    <path d={"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"} />
  </>
);

export const Warehouse = createIcon(
  <>
    <path d={"M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"} />
    <path d={"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"} />
    <path d={"M6 13h12"} />
    <path d={"M6 17h12"} />
  </>
);

export const Container = createIcon(
  <>
    <path d={"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"} />
    <path d={"M10 21.9V14L2.1 9.1"} />
    <path d={"m10 14 11.9-6.9"} />
    <path d={"M14 19.8v-8.1"} />
    <path d={"M18 17.5V9.4"} />
  </>
);

export const Briefcase = createIcon(
  <>
    <path d={"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"} />
    <rect width={"20"} height={"14"} x={"2"} y={"6"} rx={"2"} />
  </>
);

export const Eye = createIcon(
  <>
    <path d={"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"} />
    <circle cx={"12"} cy={"12"} r={"3"} />
  </>
);

export const Check = createIcon(
  <>
    <path d={"M20 6 9 17l-5-5"} />
  </>
);

export const CheckCircle2 = createIcon(
  <>
    <circle cx={"12"} cy={"12"} r={"10"} />
    <path d={"m9 12 2 2 4-4"} />
  </>
);

export const ArrowRight = createIcon(
  <>
    <path d={"M5 12h14"} />
    <path d={"m12 5 7 7-7 7"} />
  </>
);

export const Phone = createIcon(
  <>
    <path d={"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"} />
  </>
);

export const MapPin = createIcon(
  <>
    <path d={"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"} />
    <circle cx={"12"} cy={"10"} r={"3"} />
  </>
);

export const Tag = createIcon(
  <>
    <path d={"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"} />
    <circle cx={"7.5"} cy={"7.5"} r={".5"} fill={"currentColor"} />
  </>
);

export const Quote = createIcon(
  <>
    <path d={"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"} />
    <path d={"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"} />
  </>
);

export const Mail = createIcon(
  <>
    <path d={"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"} />
    <rect x={"2"} y={"4"} width={"20"} height={"16"} rx={"2"} />
  </>
);

export const MessageCircle = createIcon(
  <>
    <path d={"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"} />
  </>
);

export const Clock = createIcon(
  <>
    <circle cx={"12"} cy={"12"} r={"10"} />
    <path d={"M12 6v6l4 2"} />
  </>
);

export const Send = createIcon(
  <>
    <path d={"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"} />
    <path d={"m21.854 2.147-10.94 10.939"} />
  </>
);

export const Menu = createIcon(
  <>
    <path d={"M4 5h16"} />
    <path d={"M4 12h16"} />
    <path d={"M4 19h16"} />
  </>
);

export const X = createIcon(
  <>
    <path d={"M18 6 6 18"} />
    <path d={"m6 6 12 12"} />
  </>
);

export const ClipboardCheck = createIcon(
  <>
    <rect width={"8"} height={"4"} x={"8"} y={"2"} rx={"1"} ry={"1"} />
    <path d={"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"} />
    <path d={"m9 14 2 2 4-4"} />
  </>
);

export const AlertTriangle = createIcon(
  <>
    <path d={"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"} />
    <path d={"M12 9v4"} />
    <path d={"M12 17h.01"} />
  </>
);
