import { ErrorMessage, useField } from "formik";
import { useEffect, useState, useRef } from "react";
import { IDropdownItem } from "loglines-component";
import { components, MenuListProps } from "react-select";
import { DropdownAsync } from "loglines-component";
import { IDropdown } from "loglines-component";

export interface IFormDropdown<T = undefined> extends IDropdown<T> {
  name: string;
  parentDivClassName?: string;
  disabled?: boolean;
  showErrorMessage?: boolean;
  additionalOnClick?: (
    value: IDropdownItem<T> | IDropdownItem<T>[] | undefined,
  ) => void;
  additionalButton?: {
    title: string;
    className: string;
    onClick: () => void;
  };
  onClear?: () => void;
  variant?:
    | "yansen-default"
    | "yansen-positive"
    | "yansen-caution"
    | "yansen-negative"
    | "yansen-active"
    | "yansen-disabled"
    | "yansen-selected";
}

function FormDropdownAsync2<T>({
  options = [],
  parentDivClassName = "",
  showErrorMessage = true,
  additionalOnClick,
  onClear,
  additionalButton,
  fetchSelectedByIds,
  ...props
}: IFormDropdown<T> & {
  fetchSelectedByIds?: (
    ids: Array<string | number>,
  ) => Promise<IDropdownItem<T>[]>;
}) {
  const [field, meta, helpers] = useField(props.name);
  const [selectedItem, setSelectedItem] = useState<
    IDropdownItem<T> | IDropdownItem<T>[] | undefined
  >();
  const [mergedOptions, setMergedOptions] =
    useState<IDropdownItem<T>[]>(options);

  // Track all loaded options (from both options prop and loadOptions)
  const loadedOptionsCache = useRef<Map<string, IDropdownItem<T>>>(new Map());
  const isLoadingRef = useRef(false);

  const toKey = (v: any) => (v === null || v === undefined ? v : String(v));

  // Update cache and merged options whenever options change
  useEffect(() => {
    options.forEach((opt) => {
      loadedOptionsCache.current.set(toKey(opt.value), opt as IDropdownItem<T>);
    });

    // Merge options with any selected items that might not be in options
    const mergeWithSelected = () => {
      if (!selectedItem) {
        setMergedOptions(options);
        return;
      }

      const selectedArray = Array.isArray(selectedItem)
        ? selectedItem
        : [selectedItem];
      const optionValueSet = new Set(options.map((o) => toKey(o.value)));
      const missingSelected = selectedArray.filter(
        (item) => !optionValueSet.has(toKey(item.value)),
      );

      if (missingSelected.length > 0) {
        const merged = [...missingSelected, ...options];
        setMergedOptions(merged);
      } else {
        setMergedOptions(options);
      }
    };

    mergeWithSelected();
  }, [options, selectedItem]);

  useEffect(() => {
    let mounted = true;
    const buildSelected = async () => {
      if (isLoadingRef.current) return;
      isLoadingRef.current = true;

      try {
        if (!field.value) {
          if (mounted) setSelectedItem(undefined);
          return;
        }

        if (props.isMultiSelect) {
          const valArray = Array.isArray(field.value)
            ? field.value
            : [field.value];

          // First check cache
          const fromCache: IDropdownItem<T>[] = [];
          const missingIds: any[] = [];

          valArray.forEach((v) => {
            const cached = loadedOptionsCache.current.get(toKey(v));
            if (cached) {
              fromCache.push(cached);
            } else {
              missingIds.push(v);
            }
          });

          // Fetch missing if needed
          let fetched: IDropdownItem<T>[] = [];
          if (missingIds.length > 0 && fetchSelectedByIds) {
            fetched = await fetchSelectedByIds(missingIds);
            // Add fetched items to cache
            fetched.forEach((item) => {
              loadedOptionsCache.current.set(toKey(item.value), item);
            });
          }

          const finalSelected = [...fromCache, ...fetched];
          if (mounted) {
            setSelectedItem(finalSelected);
            if (finalSelected.length > 0 && additionalOnClick) {
              additionalOnClick(finalSelected);
            }
          }
        } else {
          const valueId = field.value;

          // Check cache first
          const cached = loadedOptionsCache.current.get(toKey(valueId));
          if (cached) {
            if (mounted) {
              setSelectedItem(cached);
              if (additionalOnClick) additionalOnClick(cached);
            }
          } else if (
            fetchSelectedByIds &&
            valueId !== null &&
            valueId !== undefined
          ) {
            const fetched = await fetchSelectedByIds([valueId]);
            const first =
              fetched && fetched.length > 0 ? fetched[0] : undefined;
            if (first) {
              loadedOptionsCache.current.set(toKey(first.value), first);
            }
            if (mounted) {
              setSelectedItem(first);
              if (first && additionalOnClick) additionalOnClick(first);
            }
          } else {
            if (mounted) setSelectedItem(undefined);
          }
        }
      } catch (err) {
        console.error("Error building selectedItem", err);
      } finally {
        isLoadingRef.current = false;
      }
    };

    buildSelected();

    return () => {
      mounted = false;
    };
  }, [field.value, props.isMultiSelect, fetchSelectedByIds]);

  const borderColorClass =
    meta.error && meta.touched ? "themes-border-red-v3-important" : "";
  const labelColorClass =
    meta.error && meta.touched ? "themes-status-red-error" : "";
  const isError = !(!meta.error || (meta.error && !meta.touched));
  const errorClassMessage = isError ? "" : "hidden";

  const CustomMenuComponent = (menuProps: MenuListProps) => {
    return (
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
  };

  // Wrap loadOptions to cache results and merge with selected items
  const wrappedLoadOptions = props.loadOptions
    ? async (inputValue: string) => {
        const result = await props.loadOptions!(inputValue);
        const loadedOptions = result || [];

        // Cache all loaded options
        loadedOptions.forEach((opt: IDropdownItem) => {
          loadedOptionsCache.current.set(
            toKey(opt.value),
            opt as IDropdownItem<T>,
          );
        });

        // Merge selected items that aren't in the loaded results
        let finalOptions = loadedOptions;
        if (selectedItem) {
          const selectedArray = Array.isArray(selectedItem)
            ? selectedItem
            : [selectedItem];
          const loadedValueSet = new Set(
            loadedOptions.map((o: IDropdownItem) => toKey(o.value)),
          );

          const missingSelected = selectedArray.filter(
            (item) => !loadedValueSet.has(toKey(item.value)),
          );

          if (missingSelected.length > 0) {
            finalOptions = [...missingSelected, ...loadedOptions];
          } else {
            console.log("✓ All selected items already in loaded options");
          }
        } else {
          console.log("✓ No selected items to merge");
        }
        return finalOptions;
      }
    : undefined;

  return (
    <div className={`${parentDivClassName} mb-3`}>
      <DropdownAsync<T>
        options={(() => {
          return mergedOptions;
        })()}
        loadOptions={wrappedLoadOptions}
        defaultOptions={mergedOptions}
        onClick={(change) => {
          if (!change) {
            helpers.setValue(null);
            setSelectedItem(undefined);
            onClear && onClear();
            return;
          }

          // Cache the selected items immediately
          if (!props.isMultiSelect) {
            const _change = change as IDropdownItem<T>;
            loadedOptionsCache.current.set(toKey(_change.value), _change);
            helpers.setValue(_change.value);
            setSelectedItem(_change);
          } else {
            const _change = change as IDropdownItem<T>[];
            _change.forEach((item) => {
              loadedOptionsCache.current.set(toKey(item.value), item);
            });
            const multiValue = _change.map((d) => d.value);
            helpers.setValue(multiValue);
            setSelectedItem(_change);
          }
        }}
        className={` ${props.className}`}
        borderColorClassName={borderColorClass}
        labelDivClassname={labelColorClass}
        value={selectedItem}
        customMenuComponent={additionalButton ? CustomMenuComponent : undefined}
        variant={props.variant}
        {...props}
      />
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

export default FormDropdownAsync2;
