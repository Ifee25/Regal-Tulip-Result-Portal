import Image from "next/image";

export default function ResultApprovalStamp({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/regal-tulip-approval-stamp.png"
      alt="Approved by Regal Tulip School"
      width={72}
      height={72}
      unoptimized
      loading="eager"
      className={`h-[72px] w-[72px] shrink-0 object-contain ${className}`}
    />
  );
}
