import { Check } from "lucide-react";

type Props = {
  color: string;
  selectColors: string[];
  setSelectColors: React.Dispatch<React.SetStateAction<string[]>>;
};

const CircleColor = ({ color, setSelectColors, selectColors }: Props) => {
  const handleSelect = () => {
    const isSelected = selectColors.includes(color);

    if (isSelected) {
      setSelectColors(selectColors.filter((c) => c !== color));
    } else {
      setSelectColors((prev) => [...prev, color]);
    }
  };
  return (
    <span
      onClick={handleSelect}
      className={`w-6 h-6 rounded-full cursor-pointer ${
        selectColors.includes(color)
          ? "flex items-center justify-center text-white"
          : ""
      }`}
      style={{ backgroundColor: color }}
    >
      {selectColors.includes(color) ? <Check size={15} /> : ""}
    </span>
  );
};

export default CircleColor;
