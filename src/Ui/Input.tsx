import { InputHTMLAttributes } from "react";

interface IProps extends InputHTMLAttributes<HTMLInputElement> {}
const Input = ({ ...rest }: IProps) => {
  return (
    <input
      className="border-[1px] border-gray-300 px-4 py-2 rounded-md focus:border-indigo-500 focus:outline-none"
      {...rest}
    />
  );
};

export default Input;
