import Image from "next/image";

export default function ResultApprovalStamp({ className = "", size = 96 }: { className?: string; size?: number }) {
  return (
    <Image
      src="/regal-tulip-approval-stamp.png"
      alt="Approved by Regal Tulip School"
      width={size}
      height={size}
      unoptimized
      loading="eager"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
