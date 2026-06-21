import { Table } from "loglines-component";
import React from "react";

function CrewDetails() {
  return (
    <div className="p-4">
      <table className="border-separate border-spacing-2">
        <tbody>
          <tr>
            <td>From</td>
            <td>
              <i className="ri-arrow-right-line"></i>
            </td>
            <td className="text-right">To</td>
          </tr>
          <tr>
            <td className="text-[#2766a5]">Area of Weakness</td>
            <td></td>
            <td className="text-right text-[#2766a5]">Area of Weakness</td>
          </tr>
          <tr>
            <td>Showed hesitancy when giving orders</td>
            <td>
              <i className="ri-arrow-right-line"></i>
            </td>
            <td className="text-right">Showed hesitancy when giving orders</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default CrewDetails;
