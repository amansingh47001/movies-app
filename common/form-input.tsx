"use client";
import { Controller, Control, FieldValues, Path } from "react-hook-form";

type FormInputProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  maxLength: number;
};

function FormInput<T extends FieldValues = FieldValues>({
  control,
  name,
  placeholder,
  type,
  disabled = false,
  maxLength
}: FormInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <input
          value={field.value}
          onChange={field.onChange}
          placeholder={placeholder}
          type={type}
          disabled={disabled}
          className="h-[45px] px-4 py-[10px] rounded-[10px] w-full bg-input placeholder:text-sm placeholder:leading-6 placeholder:tracking-normal placeholder:text-white"
          maxLength={maxLength}
        />
      )}
    />
  );
}

export default FormInput;
