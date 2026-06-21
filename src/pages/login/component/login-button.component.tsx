import { Spinner } from "loglines-component";

export const LoginButton = ({
  label,
  isLoading,
  onClick,
  loadingLabel,
}: {
  label?: string;
  isLoading: boolean;
  onClick: () => void;
  loadingLabel?: string;
}) => {
  const cursorClassname = isLoading ? "" : "cursor-pointer";
  const buttonColor = isLoading ? "themes-bg-blue-v1" : "themes-bg-blue-v1";
  return (
    <button
      type="submit" // Set type to submit so the form handles "Enter" key press
      disabled={isLoading} // Disable the button when loading
      // The onClick is still useful if the button is clicked directly or not in a form
      onClick={(e) => {
        // e.preventDefault(); // You might need this depending on your form setup
        if (!isLoading) onClick();
      }}
      className={`h-[40px] rounded-[4px] 2k:rounded-[6px] 4k:rounded-[8px] p-1 2k:p-2 4k:p-4 flex items-center justify-center ${cursorClassname} ${buttonColor} w-full`} // Added w-full for typical button behavior
    >
      {isLoading ? (
        <div className="my-[calc(0.35rem-1px)] flex gap-4">
          <Spinner variant="loader-sm" className="!mb-0" />
          <p className="themes-text-gray-v6">{loadingLabel}</p>
        </div>
      ) : (
        <div className="flex flex-row items-center themes-text-blue-v3">
          <div className="ml-1 text-size-S 2k:text-size-XL 4k:text-size-3K">
            {label || "Login"}
          </div>
        </div>
      )}
    </button>
  );
};
