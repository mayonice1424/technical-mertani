import * as React from "react";
import { cn } from "@/lib/utils";
import {
  AiOutlineLock,
  AiOutlineEye,
  AiOutlineEyeInvisible,
} from "react-icons/ai"; // Importing eye and lock icons

function Input({
  className,
  type,
  label,
  placeholder,
  onChange,
  value,
  name,
  icon,
}) {
  // Manage the visibility state of the password, only if the input type is "password"
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prevState) => !prevState);
  };

  // Determine input type based on the visibility of the password (only for "password" type)
  const inputType = type === "password" && isPasswordVisible ? "text" : type;

  return (
    <div className="w-full">
      {label && (
        <label className="font-[family-name:var(--font-family-main)]">
          {label}
        </label>
      )}
      <div className="flex items-center border border-input bg-[background-color:var(--color-background-white)] rounded-md focus-within:ring-2 focus-within:ring-ring focus-within:border-input overflow-hidden">
        {icon && (
          <span className="flex items-center justify-center px-3">{icon}</span>
        )}
        <input
          type={inputType} // Use dynamic type for password visibility only if type is "password"
          data-slot="input"
          className={cn(
            "flex h-9 w-full min-w-0 rounded-md bg-transparent px-3 py-1 text-base transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 ",
            className
          )}
          placeholder={placeholder}
          onChange={onChange}
          value={value}
          name={name}
        />
        {/* Only show password visibility toggle if the input type is "password" */}
        {type === "password" && (
          <span
            className="flex items-center justify-center px-3 cursor-pointer"
            onClick={togglePasswordVisibility}
          >
            {isPasswordVisible ? <AiOutlineEyeInvisible className="text-gray-300 text-lg" /> : <AiOutlineEye className="text-gray-300 text-lg"/>}
          </span>
        )}
      </div>
    </div>
  );
}

export { Input };
