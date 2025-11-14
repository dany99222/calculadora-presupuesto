import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { useBudget } from "../hooks/useBudget";
import AmountDisplay from "./AmountDisplay";
import "react-circular-progressbar/dist/styles.css";

export default function BudgetTracker() {
  const { dispatch, state, totalExpenses, remainingBudget } = useBudget();

  const porcentage = +((totalExpenses / state.budget) * 100).toFixed(2);

  return (
    <div className=" grid grid-cols-1 md:grid-cols-2">
      <div className="flex justify-center ">
        <CircularProgressbar
          value={porcentage}
          styles={buildStyles({
            pathColor: porcentage > 90 ? "#DC2626" : "#3B82F6",
            trailColor: "#F5F5F5",
            textSize: 9,
            textColor: porcentage > 90 ? "#DC2626" : "#3B82F6",
          })}
          text={`${porcentage}% Gastado`}
        />
      </div>

      <div className="mt-5 md:mt-0 flex flex-col justify-center items-center gap-8">
        <button
          type="button"
          className=" bg-rose-700  rounded-md hover:bg-rose-900 w-full p-3 text-white uppercase font-bold"
          onClick={() => dispatch({ type: "clean-cart" })}
        >
          {" "}
          Resetear Aplicacion
        </button>

        <AmountDisplay label="Presupuesto" amount={state.budget} />
        <AmountDisplay label="Disponible" amount={remainingBudget} />
        <AmountDisplay label="Gastado" amount={totalExpenses} />
      </div>
    </div>
  );
}
