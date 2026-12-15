interface AdaptiveTextProps {
  mobile: string;
  desktop: string;
  className?: string;
}

export default function AdaptiveText({ mobile, desktop, className = "" }: AdaptiveTextProps) {
  return (
    <>
      <span className={`md:hidden ${className}`}>{mobile}</span>
      <span className={`hidden md:inline ${className}`}>{desktop}</span>
    </>
  );
}
