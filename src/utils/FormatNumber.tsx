type FormatNumberProps = {
  value: number | string;
};

export default function FormatNumber({ value }: FormatNumberProps) {
  if (value === null || value === undefined || value === "") {
    return <span>0</span>;
  }

  const number = typeof value === "string" ? Number(value) : value;

  return <span>{number.toLocaleString("vi-VN")}</span>;
}
