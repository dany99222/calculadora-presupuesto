// Importamos reducer: Que nos servira para agregar useReducer
// Importamos  createContext: Que es para poner en toda nuestra app nuestro reducer
import {
  useReducer,
  createContext,
  type Dispatch,
  type ReactNode,
  useMemo,
} from "react";
import {
  budgetReducer,
  initialState,
  type BudgetActions,
  type BudgetState,
} from "../reducers/budget-reducer";

type BudgetContextProps = {
  state: BudgetState;
  dispatch: Dispatch<BudgetActions>;
  totalExpenses: number;
  remainingBudget: number;
};

type BudgetProviderProps = {
  children: ReactNode;
};

// Creamos el Context
// Tine la accion de tener el estado global
export const BudgetContext = createContext<BudgetContextProps>(
  {} as BudgetContextProps
);

// Siempre es un arrow function y siempre retorna algo
//  Son los datos que va a tener el context
export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  // Creamos el reducer
  const [state, dispatch] = useReducer(budgetReducer, initialState);

  const totalExpenses = useMemo(
    () => state.expenses.reduce((total, expense) => expense.amount + total, 0),
    [state.expenses]
  );

  const remainingBudget = state.budget - totalExpenses;

  return (
    <BudgetContext.Provider
      value={{
        state,
        dispatch,
        totalExpenses,
        remainingBudget,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};
