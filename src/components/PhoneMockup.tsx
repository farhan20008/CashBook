import screenOverview from "@/assets/screen-overview.jpg";

export function PhoneMockup() {
  return (
    <div
      className="relative mx-auto w-[280px] md:w-[320px] rounded-[3rem] border-[10px] border-secondary/80 bg-background overflow-hidden"
      style={{ boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6), var(--shadow-glow)" }}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-24 bg-secondary/90 rounded-b-2xl z-10" />
      <img
        src={screenOverview}
        alt="CashBook overview screen showing balance, goals and transactions"
        className="w-full rounded-[2.2rem]"
      />
    </div>
  );
}