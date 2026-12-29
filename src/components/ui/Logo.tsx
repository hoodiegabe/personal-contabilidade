import Image from "next/image";
import logo from "../../../public/logo-personal-contabilidade.png";

export function Logo({ className = "w-36 sm:w-40", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src={logo}
      alt="Personal Contabilidade"
      sizes="176px"
      loading={eager ? "eager" : "lazy"}
      className={`h-auto ${className}`}
    />
  );
}
