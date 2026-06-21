export interface IRDropdownResponse<T> {
  value: string;
  label: string;
  additionalData?: T;
}

export interface IRCrewNameDropdownPayload {
  crewName?: string;
  crewCode?: string;
}

export interface IRCrewNameDropdownAdditionalData {
  crewCode: number;
  rankName: string
}
