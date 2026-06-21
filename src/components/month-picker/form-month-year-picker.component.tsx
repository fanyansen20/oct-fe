import { useField } from "formik";
import MonthYearPicker, {
  IMonthYearPickerProps,
} from "./month-year-picker.component";

export interface IFormMonthYearPicker extends IMonthYearPickerProps {
  name: string;
  hideErrorMessage?: boolean;
  formStyle?: {
    container?: string;
  };
}

const FormMonthYearPicker = ({
  name,
  hideErrorMessage,
  formStyle,
  rangeValue,
  ...props
}: IFormMonthYearPicker) => {
  const [field, meta, helpers] = useField(name);
  const borderErrorClass = meta.touched && meta.error ? "border-red-500" : "";

  return (
    <div className={`${formStyle?.container} relative w-full`}>
      <MonthYearPicker
        styleCss={{
          borderColor: borderErrorClass,
        }}
        onChange={(range) => {
          helpers.setValue(range);
        }}
        rangeValue={field.value}
        {...props}
      />
      {meta.touched && meta.error && hideErrorMessage && (
        <div className="text-red-500 text-size-XS mt-1">{meta.error}</div>
      )}
    </div>
  );
};

export default FormMonthYearPicker;
