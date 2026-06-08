import React from "react";
import { type HTMLMotionProps, motion } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "accent" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-bold rounded-2xl shadow-sm transition-colors focus:outline-none focus:ring-4";

  const variants = {
    primary:
      "bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-300 border-b-4 border-blue-700 active:border-b-0 active:translate-y-1",
    secondary:
      "bg-emerald-500 hover:bg-emerald-600 text-white focus:ring-emerald-300 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1",
    accent:
      "bg-amber-400 hover:bg-amber-500 text-white focus:ring-amber-200 border-b-4 border-amber-600 active:border-b-0 active:translate-y-1",
    danger:
      "bg-rose-500 hover:bg-rose-600 text-white focus:ring-rose-300 border-b-4 border-rose-700 active:border-b-0 active:translate-y-1",
    ghost:
      "bg-transparent hover:bg-slate-100 text-slate-700 active:bg-slate-200 border-none shadow-none",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: variant === "ghost" ? 1.05 : 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </motion.button>
  );
};
