import Image from "next/image";

export function Logo() {
  return (
    <div className="text-foreground-50 font-semibold flex gap-2">
      <Image
        src="/logo.svg"
        alt="UI Lab"
        width={24}
        height={24}
        priority
      />
    </div>
  );
}
