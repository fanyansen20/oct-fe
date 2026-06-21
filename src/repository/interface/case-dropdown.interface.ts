export interface IAdditionalCaseCrewDropdown {
  crewCode: number;
  rankName: string;
}

export interface IAdditionalDropdownCategory {
  subCategories: {
    subCategoryId: string;
    name: string;
  }[];
}
