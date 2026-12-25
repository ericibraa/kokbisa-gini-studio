import React from "react";
import { Interactive } from "remotion";

const EndCardPart3Inner: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#000000",
      }}
    />
  );
};

export const EndCardPart3 = Interactive.create({
  Component: EndCardPart3Inner,
  layout: "absolute-fill",
  schema: {},
});
