import { useDispatch, useSelector } from "react-redux";
import {
  caseDropdownSelector,
  setCaseBuddyName,
  setCaseCategory,
  setCaseCrewName,
  setCaseCrewRank,
  setCaseSubCategory,
  setCrewCode,
} from "../dropdown.slice";
import { IDropdownItem } from "loglines-component";
import { fetchBuddyName, fetchRank } from "repository/dropdown.repository";
import {
  getCaseCategoryDropdown,
  getCaseCrewDropdown,
} from "repository/case-dropdown.repository";
import { createDebouncedLoader } from "common/common.service";
import { useMemo } from "react";

const useCaseDropdown = () => {
  const dispatch = useDispatch();
  const caseDropdownSlice = useSelector(caseDropdownSelector);
  const {
    crewNameDropdown,
    crewRankDropdown,
    categoryDropdown,
    crewCodeDropdown,
    buddyNameDropdown,
    subCategoryDropdown,
  } = caseDropdownSlice;

  // merged unique value for dropdown
  const mergeUniqueByValueDropdown = <T>(
    base: IDropdownItem<T>[],
    incoming: IDropdownItem<T>[],
  ): IDropdownItem<T>[] => {
    const map = new Map<IDropdownItem<T>["value"], IDropdownItem<T>>();

    base.forEach((item) => {
      map.set(item.value, item);
    });

    incoming.forEach((item) => {
      if (!map.has(item.value)) {
        map.set(item.value, item);
      }
    });

    return Array.from(map.values());
  };

  // load data crew by name
  const loadDropdownCrewByName = useMemo(
    () =>
      createDebouncedLoader(
        async (params?: { crewName?: string; isfirstRender?: boolean }) => {
          try {
            const fetchData = await getCaseCrewDropdown({
              crewName: params?.crewName,
            });

            const fetchedOptions = fetchData?.data ?? [];

            // First render → replace dropdown completely
            if (params?.isfirstRender) {
              dispatch(setCaseCrewName(fetchedOptions));
              return fetchedOptions;
            }

            // Subsequent search → merge with existing dropdown
            const mergedOptions = mergeUniqueByValueDropdown(
              crewNameDropdown,
              fetchedOptions,
            );

            dispatch(setCaseCrewName(mergedOptions));

            // Return only fetched options (used for autocomplete/search result)
            return fetchedOptions;
          } catch (error) {
            console.error(error);
          }
        },
        300,
      ),
    [],
  );

  // load data crew by code
  const loadDropdownCrewByCode = useMemo(
    () =>
      createDebouncedLoader(async (params: { crewCode?: number }) => {
        try {
          const fetchData = await getCaseCrewDropdown({
            crewCode: params.crewCode,
          });
          const fetchedOptions = fetchData?.data ?? [];
          dispatch(setCrewCode(fetchedOptions));

          return fetchedOptions;
        } catch (error) {
          console.error(error);
        }
      }, 300),
    [],
  );

  const loadDropdownCrewRank = useMemo(
    () =>
      createDebouncedLoader(
        async (params?: { rankName?: string; isfirstRender?: boolean }) => {
          try {
            const fetchData = await fetchRank(params?.rankName);

            if (!fetchData?.isSuccess || !fetchData.data?.length) {
              return [];
            }

            const fetchedOptions = fetchData.data;

            // First render → replace dropdown completely
            if (params?.isfirstRender) {
              dispatch(setCaseCrewRank(fetchedOptions));
              return fetchedOptions;
            }

            // Subsequent search → merge with existing dropdown
            const mergedOptions = mergeUniqueByValueDropdown(
              crewRankDropdown,
              fetchedOptions,
            );

            dispatch(setCaseCrewRank(mergedOptions));

            // Return only fetched options (used for autocomplete/search result)
            return fetchedOptions;
          } catch (error) {
            console.error(error);
          }
        },
        300,
      ),
    [],
  );

  const loadDropdownCategory = async (params?: { search?: string }) => {
    try {
      const fetchData = await getCaseCategoryDropdown(params?.search);

      if (!fetchData?.isSuccess || !fetchData.data?.length) {
        return;
      }

      const fetchedOptions = fetchData.data;
      dispatch(setCaseCategory(fetchedOptions));
    } catch (error) {
      console.error(error);
    }
  };

  const loadDropdownSubCategory = async (categoryId: string) => {
    try {
      // find data category dropdown by id
      const findDataById = categoryDropdown.find((x) => x.value === categoryId);

      if (findDataById && findDataById.additionalData) {
        // map sub category
        const mapSubCategory = findDataById.additionalData?.subCategories.map(
          (x) => ({
            value: x.subCategoryId ?? "",
            label: x.name ?? "",
          }),
        );

        dispatch(setCaseSubCategory(mapSubCategory));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const loadDropdownBuddyName = useMemo(
    () =>
      createDebouncedLoader(
        async (params?: { buddyName?: string; isfirstRender?: boolean }) => {
          try {
            const fetchData = await fetchBuddyName(params?.buddyName);

            const fetchedOptions = fetchData?.data ?? [];

            // First render → replace dropdown completely
            if (params?.isfirstRender) {
              dispatch(setCaseBuddyName(fetchedOptions));
              return fetchedOptions;
            }

            // Subsequent search → merge with existing dropdown
            const mergedOptions = mergeUniqueByValueDropdown(
              crewNameDropdown,
              fetchedOptions,
            );

            dispatch(setCaseBuddyName(mergedOptions));

            // Return only fetched options (used for autocomplete/search result)
            return fetchedOptions;
          } catch (error) {
            console.error(error);
          }
        },
        300,
      ),
    [],
  );
  return {
    crewNameDropdown,
    loadDropdownCrewByName,
    crewRankDropdown,
    loadDropdownCrewRank,
    loadDropdownCategory,
    categoryDropdown,
    loadDropdownCrewByCode,
    crewCodeDropdown,
    loadDropdownBuddyName,
    buddyNameDropdown,
    loadDropdownSubCategory,
    subCategoryDropdown,
  };
};

export default useCaseDropdown;
