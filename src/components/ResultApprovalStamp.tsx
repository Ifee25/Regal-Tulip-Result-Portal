import Image from "next/image";

export default function ResultApprovalStamp({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/regal-tulip-approval-stamp.png"
      alt="Approved by Regal Tulip School"
      width={96}
      height={96}
      unoptimized
      loading="eager"
      className={`h-[96px] w-[96px] shrink-0 object-contain ${className}`}
    />
  );
}
