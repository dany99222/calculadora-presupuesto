import { formatCurrency } from "../helpers";

type AmountDisplayprops = {
  label?: string;
  amount: number;
};

export default function AmountDisplay({ label, amount }: AmountDisplayprops) {
  return (
    <p className="text-2xl text-blue-800 font-bold select-none">
      {label && `${label}: `}
      <span className="font-black text-black">{formatCurrency(amount)}</span>
    </p>
  );
}
