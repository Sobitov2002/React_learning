import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface InputProps {
  label?: string ,
  fullWidth?: boolean;
  disabled?: boolean;
  error?: string;
  type?: "text" | "password" | "number" | "email";
  onChange?: () => void;
  value?: string;
}

const Input = ({
  label,
  fullWidth,
  disabled,
  error,
  type,
  onChange,
  value,
}: InputProps) => {
  return (
    <>
     <label className="text-lg"> {label}</label>
    <input disabled={disabled} placeholder={label} type={type} value={value} onChange={onChange} className={cn(
        "rounded-md px-2 py-1 font-bold border boder-sky-500 ",
        fullWidth ? "w-full" :"w-fit",
        error && "border-red-500 focus:ring-red-500"
    )} /></>
   
  );
};

export default Input;
