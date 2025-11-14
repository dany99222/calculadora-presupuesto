import { useContext } from "react"
import { BudgetContext } from "../context/BodgetContext"

export const useBudget = () => {
const context = useContext(BudgetContext)

if(!context){
    throw new Error('UseBudget must be used within a BudgetPrivider')
}
return context;
}