import { useDispatch, useSelector } from "react-redux";
import {
  setCourses,
  setCrewsName,
  setCrewsCode,
  setTrainingCenter,
  setVesselCode,
  setRankCode,
  dropdownSelector,
} from "./dropdown.slice";
import {
  fetchCourse,
  fetchCrewCode,
  fetchCrewName,
  fetchCrewNameDropdown,
  fetchRank,
  fetchTrainingCenter,
  fetchVessel,
} from "repository/dropdown.repository";
import { IDropdownItem } from "loglines-component";
import { ICrewNameDropdownAdditionalData } from "./dropdown.interface";

const useDropdown = () => {
  const dispatch = useDispatch();

  const { trainingCenter, courses, vesselCode, crewsName, crewsCode } =
    useSelector(dropdownSelector);

  const getTraining = async () => {
    if (trainingCenter.length > 0) return;
    const response = await fetchTrainingCenter();
    if (!response) return;
    const dropdown: IDropdownItem[] = response.data.map((d: any) => {
      return {
        label: d.label,
        value: d.value,
        additionalData: d.additionalData,
      };
    });
    dispatch(setTrainingCenter(dropdown));
  };

  const getCourse = async () => {
    if (courses.length > 0) return;
    const response = await fetchCourse();
    if (!response) return;
    const dropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[] =
      response.data.map((d) => {
        return {
          label: d.label,
          value: d.value,
          additionalData: d.additionalData,
        };
      });
    dispatch(setCourses(dropdown));
  };

  const getCrewName = async (crewName: string) => {
    const response = await fetchCrewName(crewName);
    if (!response) return [];
    const dropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[] =
      response.data.map((d) => {
        return {
          label: d.label,
          value: d.value,
          additionalData: d.additionalData,
        };
      });
    dispatch(setCrewsName(dropdown));
    return dropdown;
  };

  const getCrewCode = async (search: string) => {
    const response = await fetchCrewCode(search);
    if (!response) return [];
    const dropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[] =
      response.data.map((d: any) => {
        return {
          label: d?.additionalData?.crewCode,
          value: d.value,
          additionalData: {
            crewName: d.label,
            crewCode: d.additionalData.crewCode ?? undefined,
            rankName: d.additionalData.rankName,
          },
        };
      });
    dispatch(setCrewsCode(dropdown));
    return dropdown;
  };

  const getVesselCode = async (vesselName?: string) => {
    const response = await fetchVessel(vesselName);
    if (!response) return [];
    const dropdown: IDropdownItem<any>[] = response.data.map((d: any) => {
      return {
        label: d.label,
        value: d.value,
      };
    });
    dispatch(setVesselCode(dropdown));
    return dropdown;
  };

  const getRankCode = async () => {
    const response = await fetchRank();
    if (!response) return [];
    const dropdown: IDropdownItem<any>[] = response.data.map((d) => {
      return {
        label: d.label,
        value: d.value,
      };
    });
    dispatch(setRankCode(dropdown));
    return dropdown;
  };

  const getCrewNameWithoutSaveRedux = async (crewName?: string) => {
    const response = await fetchCrewNameDropdown({ crewName });
    if (!response?.isSuccess) return [];
    const dropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[] =
      response.data.map((d) => {
        return {
          label: d.label,
          value: d.value,
          additionalData: {
            crewName: d.label,
            crewCode: d.additionalData?.crewCode ?? 0,
            rankName: d.additionalData?.rankName ?? "",
          },
        };
      });
    return dropdown;
  };

  const getCrewCodeWithoutSaveRedux = async (crewCode?: string) => {
    const response = await fetchCrewNameDropdown({ crewCode });
    if (!response?.isSuccess) return [];
    const dropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[] =
      response.data.map((d) => {
        return {
          label: d?.additionalData?.crewCode ?? "",
          value: d.value,
          additionalData: {
            crewName: d.label,
            crewCode: d.additionalData?.crewCode ?? 0,
            rankName: d.additionalData?.rankName ?? "",
          },
        };
      });
    return dropdown;
  };

  const getCrewNameByIds = async (ids: string[]) => {
    if (!ids || ids.length === 0) return [];
    // Fetch each crew by ID and combine results
    const promises = ids.map((id) => fetchCrewNameDropdown({ crewCode: id }));
    const responses = await Promise.all(promises);

    // Filter out failed/undefined responses and flatten the data
    const dropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[] = responses
      .filter(
        (response): response is { isSuccess: true; data: any[]; meta: any } =>
          Boolean(
            response &&
              response.isSuccess &&
              Array.isArray(response.data) &&
              response.meta,
          ),
      )
      .flatMap((response) =>
        response.data.map((d) => ({
          label: d.label,
          value: d.value,
          additionalData: {
            crewName: d.label,
            crewCode: d.additionalData?.crewCode ?? 0,
            rankName: d.additionalData?.rankName ?? "",
          },
        })),
      );
    return dropdown;
  };

  //   const getAllCrewNameDropdown = async (crewName?: string) => {
  //     const response = await fetchCrewNameDropdown({ crewName });
  //     if (!response?.isSuccess) return [];
  //     const dropdown: IDropdownItem<ICrewNameDropdownAdditionalData>[] =
  //       response.data.map((d) => {
  //         return {
  //           label: d.label,
  //           value: d.value,
  //           additionalData: {
  //             crewName: d.label,
  //             crewCode: d.additionalData?.crewCode ?? 0,
  //             rankName: d.additionalData?.rankName ?? "",
  //           },
  //         };
  //       });

  //     dispatch(setCrewsName(dropdown));

  //     return dropdown;
  //   };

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

  const getAllCrewNameDropdown = async (params?: {
    crewName?: string;
    isfirstRender?: boolean;
  }) => {
    try {
      const fetchData = await fetchCrewNameDropdown({
        crewName: params?.crewName,
      });

      const fetchedOptions = fetchData?.data ?? [];

      // First render → replace dropdown completely
      if (params?.isfirstRender) {
        dispatch(setCrewsName(fetchedOptions));
        return fetchedOptions;
      }

      // Subsequent search → merge with existing dropdown
      const mergedOptions = mergeUniqueByValueDropdown(
        crewsName,
        fetchedOptions,
      );

      dispatch(setCrewsName(mergedOptions));

      // Return only fetched options (used for autocomplete/search result)
      return fetchedOptions;
    } catch (error) {
      console.error(error);
    }
  };

  return {
    getTraining,
    getCourse,
    getCrewName,
    getCrewCode,
    getRankCode,
    getVesselCode,
    getCrewCodeWithoutSaveRedux,
    getCrewNameWithoutSaveRedux,
    getCrewNameByIds,
    vesselCode,
    crewsName,
    crewsCode,
    getAllCrewNameDropdown,
  };
};

export default useDropdown;
