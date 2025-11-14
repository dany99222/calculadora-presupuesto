import { useMemo } from "react";
import { formatDate } from "../helpers";
import type { Expense } from "../types";
import AmountDisplay from "./AmountDisplay";
import { categories } from "../data/categories";
import {
  LeadingActions,
  SwipeAction,
  SwipeableListItem,
  SwipeableList,
  TrailingActions,
} from "react-swipeable-list";
import "react-swipeable-list/dist/styles.css";
import { useBudget } from "../hooks/useBudget";

type ExpenseDetailProps = {
  expense: Expense;
};

export default function ExpenseDetail({ expense }: ExpenseDetailProps) {
  const { dispatch } = useBudget();

  const categoryInfo = useMemo(
    () => categories.filter((cat) => cat.id === expense.category)[0],
    [expense]
  );

  const leadingActions = () => {
    return (
      <LeadingActions>
        <SwipeAction
          onClick={() =>
            dispatch({ type: "get-expense-by-id", payload: { id: expense.id } })
          }
        >
          Actualizar
        </SwipeAction>
      </LeadingActions>
    );
  };

  const trailingActions = () => {
    return (
      <TrailingActions>
        <SwipeAction
          destructive={true}
          onClick={() =>
            dispatch({ type: "remove-expense", payload: { id: expense.id } })
          }
        >
          Eliminar
        </SwipeAction>
      </TrailingActions>
    );
  };

  return (
    <SwipeableList>
      <SwipeableListItem
        maxSwipe={1} //Apartir de cuantos pixeles se hace la accion del efecto
        leadingActions={leadingActions()} //Arrastras del lado derecho al izquierdo
        trailingActions={trailingActions()} //Arrastras del lado isquierdo al lado derecho
      >
        {" "}
        <div className="bg-white shadow-lg p-10 w-full border-b border-gray-100 md:flex-row flex flex-col gap-5 items-center">
          <div>
            <img
              src={`/icono_${categoryInfo.icon}.svg`}
              alt={`Imagen sobre ${categoryInfo.icon}`}
              className="w-20 select-none"
            />
          </div>
          <div className="flex-1 space-y-3 text-center md:text-start select-none">
            <p className="text-sm font-bold uppercase text-slate-500">
              {categoryInfo.icon}
            </p>
            <p className="text-2xl uppercase select-none">{expense.expenseName}</p>
            <p className="text-slate-600  select-none">
              {formatDate(expense.date!.toString())}
            </p>
          </div>

          <AmountDisplay amount={expense.amount} />
        </div>
      </SwipeableListItem>
    </SwipeableList>
  );
}
