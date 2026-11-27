import { RiFontSize } from "@remixicon/react";
import React from "react";

const TableHeader = (props) => {
  const { onSort, sortColumn: sortColumns, columns } = props;

  const raiseSort = (path) => {
    const sortColumn = {
      ...sortColumns,
    };
    if (sortColumn.path === path) {
      sortColumn.order = sortColumn.order === "asc" ? "desc" : "asc";
    } else {
      sortColumn.path = path;
      sortColumn.order = "asc";
    }
    onSort(sortColumn);
  };

  const renderSortIcon = (column) => {
    if (column.path !== sortColumns.path) return null;
    if (sortColumns.order === "asc")
      return <i className="ri-arrow-up-line" style={{ fontSize: "12px" }}></i>;
    return <i className="ri-arrow-down-line" style={{ fontSize: "12px" }}></i>;
  };

  return (
    <>
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              className="clickable"
              key={column.path || column.path}
              onClick={() => raiseSort(column.path)}
            >
              {column.lable} {renderSortIcon(column)}
            </th>
          ))}
        </tr>
      </thead>
    </>
  );
};

export default TableHeader;
