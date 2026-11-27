import React from "react";

const Like = (props) => {
  let classes = "cursor_pointer ri-heart-";

  classes += !props.liked ? "line" : "fill";
  return <i className={classes} onClick={props.onClick}></i>;
};

export default Like;
