interface DemoNoticeProps {
  label?: string;
  message: string;
}

export default function DemoNotice({
  label = "Illustrative Demo Note",
  message,
}: DemoNoticeProps) {
  return (
    <div className="demo-footnote flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
      <span className="font-semibold text-[#24235C] uppercase tracking-wider text-[11px] shrink-0">
        {label}:
      </span>
      <span>{message}</span>
    </div>
  );
}
