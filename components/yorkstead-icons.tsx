import type { SVGProps } from "react";

export type AppIconId =
  | "yorkstead-systems"
  | "estate-closeout"
  | "ticketwrap"
  | "yardpass"
  | "rework-flow";

export interface YorksteadIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
  title?: string;
}

function SvgFrame({
  size = 40,
  title,
  children,
  ...props
}: YorksteadIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function YorksteadSystemsIcon(props: YorksteadIconProps) {
  return (
    <SvgFrame {...props}>
      <rect x="0" y="0" width="1024" height="1024" rx="230" fill="#11161D" />
      <circle cx="512" cy="512" r="244" fill="none" stroke="#F7F6F0" strokeWidth="34" />
      <rect x="478" y="234" width="68" height="68" fill="#11161D" />
      <rect x="488" y="244" width="48" height="48" fill="#F7F6F0" />
      <rect x="722" y="478" width="68" height="68" fill="#11161D" />
      <rect x="732" y="488" width="48" height="48" fill="#F7F6F0" />
      <rect x="478" y="722" width="68" height="68" fill="#11161D" />
      <rect x="488" y="732" width="48" height="48" fill="#F7F6F0" />
      <rect x="234" y="478" width="68" height="68" fill="#11161D" />
      <rect x="244" y="488" width="48" height="48" fill="#F7F6F0" />
      <line x1="512" y1="528" x2="512" y2="664" stroke="#F7F6F0" strokeWidth="44" strokeLinecap="square" />
      <line x1="512" y1="528" x2="394" y2="386" stroke="#F7F6F0" strokeWidth="44" strokeLinecap="square" />
      <line x1="512" y1="528" x2="630" y2="386" stroke="#0A84FF" strokeWidth="44" strokeLinecap="square" />
    </SvgFrame>
  );
}

export function EstateCloseoutIcon(props: YorksteadIconProps) {
  return (
    <SvgFrame {...props}>
      <rect x="0" y="0" width="1024" height="1024" rx="230" fill="#11161D" />
      <polyline points="248,408 512,248 776,408" fill="none" stroke="#F7F6F0" strokeWidth="44" strokeLinecap="square" strokeLinejoin="miter" />
      <polygon points="332,424 584,424 672,512 672,764 332,764" fill="none" stroke="#F7F6F0" strokeWidth="40" strokeLinejoin="miter" />
      <polygon points="584,424 584,512 672,512" fill="#0A84FF" />
      <line x1="394" y1="536" x2="546" y2="536" stroke="#F7F6F0" strokeWidth="34" strokeLinecap="square" />
      <line x1="394" y1="606" x2="594" y2="606" stroke="#F7F6F0" strokeWidth="34" strokeLinecap="square" />
      <line x1="394" y1="676" x2="512" y2="676" stroke="#F7F6F0" strokeWidth="34" strokeLinecap="square" />
      <circle cx="676" cy="686" r="106" fill="#11161D" />
      <circle cx="676" cy="686" r="84" fill="#16A34A" />
      <polyline points="638,688 666,716 718,656" fill="none" stroke="#F7F6F0" strokeWidth="34" strokeLinecap="square" strokeLinejoin="miter" />
    </SvgFrame>
  );
}

export function TicketWrapIcon(props: YorksteadIconProps) {
  return (
    <SvgFrame {...props}>
      <rect x="0" y="0" width="1024" height="1024" rx="230" fill="#11161D" />
      <path d="M 272 268 H 704 V 488 A 40 40 0 0 0 704 568 V 748 H 272 V 568 A 40 40 0 0 0 272 488 Z" fill="none" stroke="#F7F6F0" strokeWidth="42" strokeLinejoin="miter" />
      <line x1="354" y1="364" x2="622" y2="364" stroke="#F7F6F0" strokeWidth="36" strokeLinecap="square" />
      <line x1="354" y1="438" x2="548" y2="438" stroke="#F7F6F0" strokeWidth="36" strokeLinecap="square" />
      <line x1="336" y1="528" x2="640" y2="528" stroke="#F7F6F0" strokeWidth="20" strokeDasharray="28 32" strokeLinecap="butt" />
      <rect x="354" y="616" width="212" height="44" fill="#0A84FF" />
      <circle cx="676" cy="686" r="106" fill="#11161D" />
      <circle cx="676" cy="686" r="84" fill="#16A34A" />
      <polyline points="638,688 666,716 718,656" fill="none" stroke="#F7F6F0" strokeWidth="34" strokeLinecap="square" strokeLinejoin="miter" />
    </SvgFrame>
  );
}

export function YardPassIcon(props: YorksteadIconProps) {
  return (
    <SvgFrame {...props}>
      <rect x="0" y="0" width="1024" height="1024" rx="230" fill="#11161D" />
      <rect x="272" y="424" width="48" height="328" fill="#F7F6F0" />
      <rect x="372" y="492" width="388" height="260" fill="none" stroke="#F7F6F0" strokeWidth="40" strokeLinejoin="miter" />
      <rect x="428" y="558" width="276" height="46" fill="#0A84FF" />
      <line x1="428" y1="664" x2="572" y2="664" stroke="#F7F6F0" strokeWidth="34" strokeLinecap="square" />
      <polygon points="354,376 424,358 400,414 330,432" fill="#F7F6F0" />
      <polygon points="468,348 538,330 514,386 444,404" fill="#F7F6F0" />
      <polygon points="582,320 652,302 628,358 558,376" fill="#F7F6F0" />
      <polygon points="696,292 766,274 742,330 672,348" fill="#F7F6F0" />
      <circle cx="296" cy="400" r="64" fill="#11161D" />
      <circle cx="296" cy="400" r="46" fill="#FDE68A" />
      <circle cx="296" cy="400" r="16" fill="#11161D" />
    </SvgFrame>
  );
}

export function ReworkFlowIcon(props: YorksteadIconProps) {
  return (
    <SvgFrame {...props}>
      <rect x="0" y="0" width="1024" height="1024" rx="230" fill="#11161D" />
      <rect x="274" y="688" width="476" height="32" fill="#F7F6F0" />
      <rect x="286" y="720" width="64" height="40" fill="#F7F6F0" />
      <rect x="480" y="720" width="64" height="40" fill="#F7F6F0" />
      <rect x="674" y="720" width="64" height="40" fill="#F7F6F0" />
      <rect x="334" y="528" width="356" height="148" fill="none" stroke="#F7F6F0" strokeWidth="38" strokeLinejoin="miter" />
      <rect x="394" y="376" width="236" height="140" fill="none" stroke="#F7F6F0" strokeWidth="38" strokeLinejoin="miter" />
      <rect x="522" y="416" width="68" height="46" fill="#FDE68A" />
      <polyline points="274,484 274,274 708,274" fill="none" stroke="#0A84FF" strokeWidth="36" strokeLinecap="square" strokeLinejoin="miter" />
      <polygon points="758,274 686,232 686,316" fill="#0A84FF" />
      <polyline points="750,368 750,554" fill="none" stroke="#0A84FF" strokeWidth="36" strokeLinecap="square" strokeLinejoin="miter" />
      <polygon points="750,606 708,534 792,534" fill="#0A84FF" />
    </SvgFrame>
  );
}

export function YorksteadAppIcon({
  id,
  ...props
}: YorksteadIconProps & { id: AppIconId }) {
  switch (id) {
    case "yorkstead-systems":
      return <YorksteadSystemsIcon {...props} />;
    case "estate-closeout":
      return <EstateCloseoutIcon {...props} />;
    case "ticketwrap":
      return <TicketWrapIcon {...props} />;
    case "yardpass":
      return <YardPassIcon {...props} />;
    case "rework-flow":
      return <ReworkFlowIcon {...props} />;
  }
}
