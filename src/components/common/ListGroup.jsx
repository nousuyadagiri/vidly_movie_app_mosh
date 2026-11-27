import React from "react";

const ListGroup = (props) => {
  const { items, onItemSelect, selectedItem } = props;

  return (
    <>
      <ul className="list-group">
        {items.map((item) => {
          const { name } = item;
          return (
            <li
              key={name}
              onClick={() => onItemSelect(item)}
              className={
                item === selectedItem
                  ? "list-group-item active"
                  : "list-group-item"
              }
              style={{ cursor: "pointer" }}
            >
              {name}
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default ListGroup;
