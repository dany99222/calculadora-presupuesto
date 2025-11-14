import { useState } from "react";
import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";

export default function BudgetForm() {
  // state local para validar formulario, una vez pase la validacion se introduce al reduce
  const [budget, setBudget] = useState(0);
  const { dispatch } = useBudget();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBudget(+e.target.value);
  };

  const isValid = useMemo(() => {
    return isNaN(budget) || budget <= 0;
  }, [budget]);

  const handleSubmit = (e: React.MouseEvent<HTMLFormElement, MouseEvent>) => {
    e.preventDefault();

    dispatch({ type: "add-budget", payload: { budget } });
  };

  return (
    <form className="space-y-5" onClick={handleSubmit}>
      <div className="flex flex-col space-y-8">
        <label
          htmlFor="budget"
          className="text-4xl text-blue-600 font-bold text-center"
        >
          Definir Presupuesto
        </label>
        <input
          id="budget"
          name="budget"
          type="number"
          placeholder="Ej: $5000"
          className=" tracking-widest font-bold text-2xl text-center w-full md:max-w-96 md:mx-auto bg-white border border-gray-400 p-3 rounded-lg"
          value={budget || ""}
          onChange={handleChange}
        />
      </div>

      <input
        type="submit"
        value="Enviar"
        className=" disabled:opacity-40 disabled:cursor-not-allowed tracking-widest uppercase bg-blue-700 p-2 rounded-lg hover:bg-blue-800 cursor-pointer block mx-auto w-full md:max-w-96 text-white font-black"
        disabled={isValid}
      />
      {isValid && (
        <p className="text-red-600 text-center">Presupuesto no valido</p>
      )}
    </form>
  );
}
