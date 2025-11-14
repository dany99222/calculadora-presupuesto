import type { ReactNode } from "react";

type ErrorMessageProps = {
  children: ReactNode;
};
export default function ErrorMesasage({ children }: ErrorMessageProps) {
  return (
    <p className="bg-red-600 p-2 text-white font-bold text-sm text-center">
      {children}
    </p>
  );
}
