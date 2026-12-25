import { ArrowUpRight } from "lucide-react";

function Button({
  children,
  href = "#contact",
  variant = "primary",
  icon = true,
}) {
  const styles = {
    primary: "bg-[#1473E6] text-white hover:bg-[#0D63CC]",
    secondary: "bg-white text-[#1D1D1F] hover:bg-gray-100",
    outline:
      "border border-gray-300 text-[#1D1D1F] hover:border-[#1473E6]",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${styles[variant]}`}
    >
      {children}
      {icon && <ArrowUpRight size={16} />}
    </a>
  );
}

export default Button;