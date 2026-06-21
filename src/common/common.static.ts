import { IMeta, IMeta3 } from "loglines-component";

export const requiredMessage = (fieldName: string) =>
  `${fieldName} is required`;
export const invalidEmailMessage = () => `Invalid Email`;
export const invalidNumberMessage = (fieldName: string) =>
  `${fieldName} must be a number`;

// initial meta data
export const initialMeta: IMeta3 = {
    page: 0,
    size: 0,
    total_data: 0,
    data_count: 0,
    total_page: 0,
    is_first: false,
    is_last: false,
    start: 0,
    end: 0
};
