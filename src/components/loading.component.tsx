import { Spinner } from "loglines-component";
import React from "react";

const Loading = () => {
  return (
    <div className="col-span-4 w-full h-full flex items-center justify-center border-t bg-white">
      <Spinner />
    </div>
  );
};

export default Loading;
