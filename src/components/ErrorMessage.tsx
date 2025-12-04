type Props = {
  msg: string;
};

const ErrorMessage = ({ msg }: Props) => {
  return msg ? (
    <div
      className="block text-red-600 text-sm font-semibold break-all
"
    >
      {msg}
    </div>
  ) : null;
};

export default ErrorMessage;
