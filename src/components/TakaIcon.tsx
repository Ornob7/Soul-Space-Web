import React from "react";

type Props = {
  fontSize?: string;
  fontWeight?: string;
  color?: string;
};
function TakaIcon({ fontSize = "28", fontWeight = "bold", color }: Props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      color={color}
    >
      <text x="4" y="18" fontSize={fontSize} fontWeight={fontWeight}>
        ৳
      </text>
    </svg>
  );
}

export default TakaIcon;
