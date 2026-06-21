import "./month-year-picker.style.css";
import { Button } from "loglines-component";
import { useMonthYearPicker } from "./month-year-picker.service";

export interface IMonthYear {
  month: number; // 0-11;
  year: number;
}

export interface IMonthRange {
  start: IMonthYear | null;
  end: IMonthYear | null;
}
export interface IMonthYearPickerProps {
  disabledMonths?: number[]; // example: [0, 1, 11]
  onChange?: (range: IMonthRange) => void;
  isDisabled?: boolean;
  placeholder?: string;
  label?: string;
  styleCss?: {
    borderColor?: string;
  };
  rangeValue?: IMonthRange;
}

const MonthYearPicker: React.FC<IMonthYearPickerProps> = (props) => {
  const { isDisabled, placeholder, label, styleCss } = props;

  const {
    ref,
    isOpen,
    setIsOpen,
    range,
    formatMonthYear,
    view,
    setView,
    setYear,
    currentYear,
    year,
    monthsStatic,
    isMonthInRange,
    handleMonthClick,
    isDisabledMonth,
    rangeYearOption,
    setRangeYearOption,
    years,
  } = useMonthYearPicker(props);

  const backroundColorComponent = isDisabled
    ? "bg-[--loglines-gray-v1]"
    : "bg-[--loglines-white]";

  const borderColorComponent = styleCss?.borderColor
    ? styleCss.borderColor
    : "border-[--loglines-gray-v2]";

  return (
    <div className="h-[40px] w-full relative" ref={ref}>
      {/* label */}
      {label && (
        <div className="text-size-XS absolute left-[9px] z-[1]">
          <div className="bg-white relative flex items-center h-[1px] px-1">
            <div>{label}</div>
          </div>
        </div>
      )}

      {/* input */}
      <div
        className={`${backroundColorComponent} ${borderColorComponent} border h-full w-full rounded px-2 flex items-center !cursor-pointer justify-between absolute top-0  `}
        onClick={() => !isDisabled && setIsOpen((o) => !o)}
      >
        {range.start && range.end ? (
          <div className="truncate text-size-S">
            {formatMonthYear(range.start)} ~ {formatMonthYear(range.end)}
          </div>
        ) : (
          <div className="text-size-XS text-[--loglines-gray-v2]">
            {placeholder ? placeholder : "Select here"}
          </div>
        )}
        <span className="border-l ml-2">
          <i className="ri-calendar-event-line"></i>
        </span>
      </div>

      {isOpen ? (
        <div className="picker fixed top-[126px] z-[11]">
          {view === "month" ? (
            <>
              {/* Header */}
              <div className="header w-full flex justify-between">
                <Button
                  onClick={() => {
                    setYear((y) => y - 1);
                  }}
                  icon="ri-arrow-left-s-line"
                  className="h-[40px] w-[44px]"
                ></Button>
                <span
                  onClick={() => setView("year")}
                  className="cursor-pointer"
                >
                  {year}
                </span>
                <Button
                  onClick={() => {
                    setYear((y) => y + 1);
                  }}
                  isDisabled={currentYear === year}
                  icon="ri-arrow-right-s-line"
                  className="h-[40px] w-[44px]"
                >
                  ›
                </Button>
              </div>

              {/* Month Grid */}
              <div className="grid">
                {monthsStatic.map((m, idx) => {
                  const disabled = isDisabledMonth(idx);
                  const selected =
                    (range.start?.month === idx && range.start.year === year) ||
                    (range.end?.month === idx && range.end.year === year);

                  const inRange = isMonthInRange(idx);

                  return (
                    <button
                      key={m}
                      disabled={disabled}
                      onClick={() => handleMonthClick(idx)}
                      className={[
                        "month",
                        disabled && "disabled",
                        selected && "selected",
                        inRange && "range",
                      ].join(" ")}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {/* Header */}
              <div className="header w-full flex justify-between">
                <Button
                  onClick={() => {
                    setRangeYearOption((prev) => ({
                      from: prev.from - 12,
                      to: prev.from - 1,
                    }));
                  }}
                  icon="ri-arrow-left-s-line"
                  className="h-[40px] w-[44px]"
                ></Button>
                <span
                  className="cursor-pointer"
                  onClick={() => setView("month")}
                >
                  {rangeYearOption.from} - {rangeYearOption.to}
                </span>
                <Button
                  onClick={() => {
                    setRangeYearOption((prev) => ({
                      from: prev.to + 1,
                      to: prev.to + 12,
                    }));
                  }}
                  isDisabled={currentYear === rangeYearOption.to}
                  icon="ri-arrow-right-s-line"
                  className="h-[40px] w-[44px]"
                >
                  ›
                </Button>
              </div>

              {/* Year Grid */}
              <div className="grid">
                {years.map((y) => {
                  const selected =
                    range.start?.year === y || range.end?.year === y;
                  const inRange =
                    y >= (range?.start?.year ?? 0) &&
                    y <= (range?.end?.year ?? 0);

                  return (
                    <button
                      key={y}
                      onClick={() => {
                        setYear(y);
                        setView("month");
                      }}
                      className={[
                        "month",
                        selected && "selected",
                        inRange && "range",
                      ].join(" ")}
                    >
                      {y}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default MonthYearPicker;
