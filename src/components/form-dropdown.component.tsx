import { ErrorMessage, useField } from "formik";
import { useEffect, useState } from "react";
import Select, { components, MenuListProps } from "react-select";
import { IDropdownItem, IFormDropdown } from "loglines-component";

const ClearIndicator = (props: any) => {
  return (
    <components.ClearIndicator {...props}>
      <div
        className="ri-close-line cursor-pointer text-gray-400 hover:text-gray-600"
        onMouseDown={(e) => {
          e.stopPropagation(); // 👈 stop before bubbling to backdrop
          props.clearValue();
        }}
      />
    </components.ClearIndicator>
  );
};

function FormDropdown<T>({
  options = [],
  parentDivClassName = "",
  showErrorMessage = true,
  additionalOnClick,
  onClear,
  additionalButton,
  isMultiSelect,
  label,
  className,
  disabled = false, // <-- add default
  ...props
}: IFormDropdown<T> & { label?: string, disabled?: boolean }) {
  const [field, meta, helpers] = useField(props.name);
  const [isFocused, setIsFocused] = useState(false);

  const [selectedItem, setSelectedItem] = useState<
    IDropdownItem<T> | IDropdownItem<T>[] | null
  >(null);

  useEffect(() => {
    if (!field.value) {
      setSelectedItem(null);
      return;
    }
    if (isMultiSelect) {
      const valArray = field.value as any[];
      const items = options.filter((x) => valArray.includes(x.value));
      setSelectedItem(items);
      if (additionalOnClick) additionalOnClick(items);
    } else {
      const item = options.find((x) => x.value === field.value) || null;
      setSelectedItem(item);
      if (item && additionalOnClick) additionalOnClick(item);
    }
  }, [field.value, options]);

  const isError = !!(meta.error && meta.touched);
  const errorClassMessage = isError ? "" : "hidden";

  const CustomMenuComponent = (menuProps: MenuListProps) => (
    <div>
      <components.MenuList {...menuProps}>
        {menuProps.children}
      </components.MenuList>
      {additionalButton && (
        <div
          className={additionalButton.className}
          onMouseDown={additionalButton.onClick}
        >
          {additionalButton.title}
        </div>
      )}
    </div>
  );

  return (
    <div className={`${parentDivClassName} mb-3`}>
      <div className="relative peer">
        {label && (
          <label
            className={`
                absolute -top-2 left-2 ${disabled ? 'bg-transparent' : 'bg-white'} px-1 text-[12px] z-10
                transition-colors m-0 p-0
            `}
          >
            {label}
          </label>
        )}
        <Select
          className={`${className} ${isError ? "border-red-500" : "border-[#C1C9DA]"}`}
          classNamePrefix="react-select"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          options={options}
          isMulti={isMultiSelect}
          isClearable
          isDisabled={disabled}
          value={selectedItem as any}
          onChange={(change) => {
            if (!change) {
              helpers.setValue(null);
              onClear && onClear();
              setSelectedItem(null);
              return;
            }
            if (!isMultiSelect) {
              const _change = change as IDropdownItem<T>;
              helpers.setValue(_change.value);
              setSelectedItem(_change);
            } else {
              const _change = change as IDropdownItem<T>[];
              helpers.setValue(_change.map((d) => d.value));
              setSelectedItem(_change);
            }
          }}
          styles={{
            control: (base, state) => ({
              ...base,
              minHeight: "40px",
              height: "40px",
              backgroundColor: disabled ? "#e0e5ef" : "#fff",
              borderColor: state.isFocused
                ? isError
                  ? "#f87171"
                  : "#C1C9DA"
                : isError
                  ? "#f87171"
                  : "#C1C9DA",
              boxShadow: "none",
              "&:hover": {
                borderColor: state.isFocused
                  ? "#C1C9DA"
                  : isError
                    ? "#f87171"
                    : "#C1C9DA",
              },
            }),
            dropdownIndicator: (base, state) => ({
              ...base,
              color: state.isFocused
                ? isError
                  ? "#f87171"
                  : "#C1C9DA"
                : isError
                  ? "#f87171"
                  : "#C1C9DA",
            }),
            menu: (base) => ({
              ...base,
              border: "1px solid #C1C9DA", // 👈 add border to menu container
              borderRadius: "5px", // optional rounded corners
              marginTop: "4px", // spacing from control
              zIndex: 9999, // keep it on top
            }),
            menuList: (base) => ({
              ...base,
              fontFamily: "Helvetica Neue, Arial, sans-serif",
              fontSize: "12px",
              fontColor: "#525D73",
            }),
            option: (base, state) => ({
              ...base,
              backgroundColor: state.isSelected
                ? "#74A8DC" // selected background
                : state.isFocused
                  ? "#E0F0FB" // light blue hover
                  : "transparent",
              color: state.isSelected
                ? "#fff" // white text on selected
                : state.isFocused ? "#2766A5" :"#1e293b", // normal dark text
              cursor: "pointer",
              fontSize: "12px",
            }),
            singleValue: (base) => ({
              ...base,
              fontFamily: "Helvetica Neue, Arial, sans-serif",
              fontSize: "12px",
              fontColor: "#525D73",
            }),
            multiValue: (base) => ({
              ...base,
              fontFamily: "Helvetica Neue, Arial, sans-serif",
              fontSize: "12px",
              fontColor: "#525D73",
            }),
            multiValueLabel: (base) => ({
              ...base,
              fontFamily: "Helvetica Neue, Arial, sans-serif",
              fontSize: "12px",
              fontColor: "#525D73",
            }),
          }}
          components={{
            IndicatorSeparator: () => null,
            ...(additionalButton ? { MenuList: CustomMenuComponent } : {}),
            ClearIndicator
          }}
          {...props}
        />
      </div>

      <div
        className={`ml-small-x text-size-XS text-red-500 ${
          !showErrorMessage ? "hidden" : errorClassMessage
        }`}
      >
        <ErrorMessage name={props.name} component="p" />
      </div>
    </div>
  );
}

export default FormDropdown;
