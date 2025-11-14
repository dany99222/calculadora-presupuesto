import { categories } from "../data/categories";
import DatePicker from "react-date-picker";
import "react-calendar/dist/Calendar.css";
import "react-date-picker/dist/DatePicker.css";
import { useEffect, useState } from "react";
import type { DraftExpense } from "../types";
import type { Value } from "react-calendar/dist/shared/types.js";
import ErrorMesasage from "./ErrorMesasage";
import { useBudget } from "../hooks/useBudget";

export default function ExpenseForm() {
  const [expense, setExpense] = useState<DraftExpense>({
    amount: 0,
    expenseName: "",
    category: "",
    date: new Date(),
  });

  const [error, setError] = useState("");
  const [previousAmount, setPreviousAmount] = useState(0);
  const { dispatch, state, remainingBudget } = useBudget();

  useEffect(() => {
    if (state.editingID) {
      const editingExpense = state.expenses.filter(
        (expense) => expense.id === state.editingID
      )[0];

      setExpense(editingExpense);
      setPreviousAmount(editingExpense.amount);
    }
  }, [state]);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const isAmountField = ["amount"].includes(name);

    setExpense({
      ...expense,
      [name]: isAmountField ? Number(value) : value,
    });
  };

  const handleChangeDate = (value: Value) => {
    setExpense({
      ...expense,
      date: value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validar
    if (Object.values(expense).includes("")) {
      setError("Todos los campos son obligatorios");
      return;
    }

    //Validar no pasarme del limite
    if (expense.amount - previousAmount > remainingBudget) {
      setError("Ese gasto se sale del presupuesto");
      return;
    }

    // Agregar un nuevo gasto o actualizar gasto
    if (state.editingID) {
      dispatch({
        type: "update-expense",
        payload: { expense: { id: state.editingID, ...expense } },
      });
    } else {
      dispatch({ type: "add-expense", payload: { expense } });
    }

    // Reinciiar el state
    setExpense({
      amount: 0,
      expenseName: "",
      category: "",
      date: new Date(),
    });

    setPreviousAmount(0);
  };

  return (
    <form action="space-y-5" onSubmit={handleSubmit}>
      <legend
        className={`py-4 uppercase text-center text-2xl font-black border-b-4 ${
          state.editingID ? "border-green-600" : "border-blue-600"
        }`}
      >
        {state.editingID ? "Editando" : "Nuevo Gasto"}
      </legend>
      {error && <ErrorMesasage>{error}</ErrorMesasage>}
      <div className="flex flex-col gap-3">
        <label htmlFor="expenseName" className="text-xl font-semibold">
          Nombre Gasto:{" "}
        </label>
        <input
          type="text"
          id="expenseName"
          placeholder="Anade el nombre del gasto"
          className="bg-slate-100 p-2 text-center"
          name="expenseName"
          value={expense.expenseName}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="expenseName" className="text-xl font-semibold">
          Cantidad:{" "}
        </label>
        <input
          type="number"
          id="amount"
          placeholder="Anade la cantidad del gasto: EJ: $200"
          className="bg-slate-100 p-2 text-center"
          name="amount"
          value={expense.amount}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="expenseName" className="text-xl font-semibold">
          Categoria:{" "}
        </label>
        <select
          name="category"
          id="category"
          className="uppercase text-center bg-slate-100 p-2"
          value={expense.category}
          onChange={handleChange}
        >
          <option disabled value="">
            -- Selecione --
          </option>
          {categories.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="expenseName" className="text-xl font-semibold">
          Fecha Gasto:{" "}
        </label>
        <DatePicker
          className="bg-slate-100 p-2 border-0"
          value={expense.date}
          onChange={handleChangeDate}
        />
      </div>

      <input
        type="submit"
        className={`mt-5 ${
          !state.editingID
            ? "bg-blue-600 hover:bg-blue-800"
            : "bg-green-600 hover:bg-green-800"
        }  cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg`}
        value={state.editingID ? "Guardar Cambios" : "Registrar Gasto"}
      />
    </form>
  );
}
