import { useState, useRef, useEffect } from "react";
import {
  IMonthRange,
  IMonthYear,
  IMonthYearPickerProps,
} from "./month-year-picker.component";

export const useMonthYearPicker = (props: IMonthYearPickerProps) => {
  const { onChange, rangeValue } = props;
 
  const monthsStatic = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const toIndex = ({ year, month }: IMonthYear) => year * 12 + month;

  const isBetween = (
    target: IMonthYear,
    start: IMonthYear,
    end: IMonthYear,
  ) => {
    const t = toIndex(target);
    const s = toIndex(start);
    const e = toIndex(end);
    return t >= s && t <= e;
  };

  const formatMonthYear = ({ month, year }: IMonthYear) =>
    `${monthsStatic[month]} ${year}`;

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth(); // 0–11

  const [year, setYear] = useState(new Date().getFullYear());
  const [range, setRange] = useState<IMonthRange>(
    rangeValue ?? { start: null, end: null },
  );

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [view, setView] = useState<"month" | "year">("month");
  const [rangeYearOption, setRangeYearOption] = useState<{
    from: number;
    to: number;
  }>({
    from: currentYear - 11,
    to: currentYear,
  });

  const years = Array.from({ length: 12 }, (_, i) => rangeYearOption.from + i);

  const handleMonthClick = (month: number) => {
    if (!range.start || range.end) {
      setRange({ start: { year, month }, end: null });
      return;
    }

    const start = range.start;
    const end = { year, month };

    const nextRange =
      toIndex(end) < toIndex(start)
        ? { start: end, end: start }
        : { start, end };

    setRange(nextRange);
    onChange?.(nextRange);
    setIsOpen(false);
  };

  const isMonthInRange = (month: number) => {
    if (!range.start || !range.end) return false;
    return isBetween({ year, month }, range.start, range.end);
  };

  const isDisabledMonth = (month: number) =>
    toIndex({ year, month }) >
    toIndex({ year: currentYear, month: currentMonth });

  const ref = useRef<HTMLDivElement>(null);

  // Close month picker when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return {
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
  };
};
