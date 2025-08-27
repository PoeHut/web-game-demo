"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "next-themes";
import { ThemeOptionsProps } from "./props.type";

const themeOptions: ThemeOptionsProps[] = [
  {
    value: "light",
    label: "Light",
  },
  {
    value: "dark",
    label: "Dark",
  },
  {
    value: "system",
    label: "System",
  },
] as const;

const ModeSelectBox = () => {
  const { setTheme } = useTheme();

  return (
    <Select onValueChange={setTheme}>
      <SelectTrigger className="w-[100px] sm:w-[120px] md:w-[130px] sm:text-sm ">
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel className="text-xs sm:text-sm ">
            Select your theme
          </SelectLabel>
          {themeOptions.map(({ value, label }) => (
            <SelectItem
              key={value}
              value={value}
              className="text-xs sm:text-sm  r"
            >
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default ModeSelectBox;
