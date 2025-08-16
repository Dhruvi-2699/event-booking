import React from "react";
import { IconType } from "react-icons";

interface IconInputProps {
  id: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  Icon: IconType;
  error?: string;
  required?: boolean;
  className?: string;
  autoComplete?: string;
  pattern?: string;
  title?: string;
  maxLength?: number;
}

const IconInput: React.FC<IconInputProps> = ({
  id,
  name,
  type,
  placeholder,
  value,
  onChange,
  Icon,
  error,
  required = true,
  className = "",
  autoComplete,
  pattern,
  title,
  maxLength,
}) => {
  return (
    <div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-gray-400" />
        </div>
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          className={`appearance-none relative block w-full px-3 py-2 pl-10 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm ${className}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          pattern={pattern}
          title={title}
          maxLength={maxLength}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default IconInput;
