import React, { useState, useEffect, useRef } from "react";
import { useField, useFormikContext } from "formik";
import { IDropdownItem } from "loglines-component";

interface SearchableDropdownProps<T> {
  name: string;
  placeholder?: string;
  label?: string;
  additionalDataHandling?: (value: any) => void;
  containerClassName?: string;
  options?: IDropdownItem<T>[];
  inputType?: "text" | "number";
  additionalClick?: (data: IDropdownItem<T> | null) => void;
  isLoading?: boolean;
}

const FormSearchableDropdown = <T,>({
  name,
  placeholder = "Search...",
  label,
  containerClassName,
  options = [],
  inputType = "text",
  additionalClick,
  isLoading,
}: SearchableDropdownProps<T>) => {
  const [open, setOpen] = useState(false);

  const [field, meta, helpers] = useField(name);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const borderErrorClass =
    meta.touched && meta.error ? "border-red-500" : "border-[#c1c9da]";

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = async (option: IDropdownItem<T>) => {
    helpers.setValue("");
    setOpen(false);
    additionalClick && additionalClick(option);
  };

  const handleClear = () => {
    helpers.setValue("");
    additionalClick && additionalClick(null);
    setOpen(false);
  };

  return (
    <div className={`relative ${containerClassName}`} ref={dropdownRef}>
      <label className="ml-[10px] text-[12px] bg-white relative px-[3px] top-[0.3rem] translate-y-[-0.4rem] z-10">
        {label}
      </label>

      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          value={field.value}
          onChange={(e) => {
            helpers.setValue(e.target.value);
            setOpen(true);
          }}
          className={`w-full border rounded pl-[8px] pr-[30px] py-2 outline-none -mt-4 h-[40px] bg-transparent text-[12px] placeholder:text-[#c1c9da] ${borderErrorClass}`}
          name={name}
          autoComplete="off"
        />
        {field.value && (
          <button
            type="button"
            onClick={handleClear}
            className="top-[14px] ri-close-line absolute right-2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          />
        )}
      </div>

      {open && (
        <div className="absolute z-20 w-full bg-white border rounded shadow max-h-60 overflow-y-auto">
          {isLoading && (
            <div className="px-2 py-1 text-[12px] text-gray-500">
              Loading...
            </div>
          )}
          {!isLoading && options.length === 0 && field.value && (
            <div className="px-2 py-1 text-[12px] text-gray-500">
              No results
            </div>
          )}
          {!isLoading &&
            options.map((opt) => (
              <div
                key={opt.value}
                onClick={() => handleSelect(opt)}
                className="px-2 py-1 hover:bg-gray-100 cursor-pointer text-[12px] z-20"
              >
                {opt.label}
              </div>
            ))}
        </div>
      )}

      {meta.touched && meta.error && (
        <div className="text-red-500 text-size-XS mt-1">{meta.error}</div>
      )}
    </div>
  );
};

export default FormSearchableDropdown;
