import Image from "next/image";

export default function ReportSignature({ section }: { section: "Nursery" | "Primary" }) {
  const nursery = section === "Nursery";

  return (
    <Image
      src={nursery ? "/report-signature-nursery.png" : "/report-signature-primary.png"}
      alt={nursery ? "Head Teacher’s signature" : "School Director’s signature"}
      width={112}
      height={32}
      loading="eager"
      unoptimized
      className="absolute bottom-0 left-0 h-8 w-28 max-w-full object-contain object-left-bottom"
    />
  );
}
