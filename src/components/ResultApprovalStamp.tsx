import Image from "next/image";

export default function ResultApprovalStamp({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/regal-tulip-approval-stamp.png"
      alt="Approved by Regal Tulip School"
      width={64}
      height={64}
      unoptimized
      loading="eager"
      className={`h-[64px] w-[64px] shrink-0 object-contain ${className}`}
    />
  );
}
