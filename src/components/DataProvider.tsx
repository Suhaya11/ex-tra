import { ReactElement, useReducer, createContext, useState } from "react";

export interface expense {
  name: string;
  type: string;
  category: string;
  amount: number;
  date: Date;
  id: string | number;
}
export interface expenseState {
  expense: stateType;
  dispatch: React.Dispatch<ActionType>;
  totalIncome: number;
  totalSpent: number;
  totalBalance: number;
  isLoading?: boolean;
  setIsLoading?: React.Dispatch<
    React.SetStateAction<string | number | boolean | null>
  >;
  isOptionOpen: string | number | boolean | null;
  setIsOptionOpen: React.Dispatch<
    React.SetStateAction<string | number | boolean | null>
  >;
  isComfirmDeleteOpen: string | number | boolean | null;
  setIsComfirmDeleteOpen: React.Dispatch<
    React.SetStateAction<string | number | boolean | null>
  >;
  isEditing: string | null | number;
  setIsEditing: React.Dispatch<React.SetStateAction<null | string | number>>;
}

const initialData: expense[] = [
  {
    name: "school fee",
    type: "out",
    category: "education",
    amount: 33,
    date: new Date(),
    id: crypto.randomUUID(),
  },
  {
    name: "school fee",
    type: "in",
    category: "education",
    amount: 33,
    date: new Date("12/21/2025"),
    id: crypto.randomUUID(),
  },
  {
    name: "school fee",
    type: "in",
    category: "education",
    amount: 33,
    date: new Date(),
    id: crypto.randomUUID(),
  },
];

const REDUCER_ACTION_TYPE = {
  ADD: "ADD",
  EDIT: "EDIT",
  DELETE: "DELETE",
  RESET: "RESET",
};
export type ActionType = {
  type: "ADD" | "EDIT" | "DELETE" | "RESET";
  payload?: expense;
};
type stateType = {
  initialData: expense[];
  currancy: string;
  screenMode: "light" | "dark";
  sort: "name" | "date" | "category";
};
const initialState: stateType = {
  initialData,
  currancy: "$",
  screenMode: "light",
  sort: "date",
};
const reducer = (state: stateType, acion: ActionType): stateType => {
  switch (acion.type) {
    case REDUCER_ACTION_TYPE.ADD:
      if (!acion.payload) return { ...state };
      return { ...state, initialData: [acion.payload, ...state.initialData] };
    case REDUCER_ACTION_TYPE.DELETE:
      if (!acion.payload)
        throw new Error("cannot delete item that does not exist");
      else {
        const { id } = acion.payload;

        const filteredTransacs = state.initialData.filter(
          (transaction) => transaction.id !== id
        );
        return { ...state, initialData: [...filteredTransacs] };
      }
    case REDUCER_ACTION_TYPE.EDIT:
      if (!acion.payload)
        throw new Error("invalid reference to transaciton that doe not exist");
      else {
        const { id, date, name, type, amount, category } = acion.payload;
        return {
          ...state,
          initialData: state.initialData.map((transaction) => {
            if (transaction.id === id) {
              return {
                ...transaction,
                name: name,
                type: type,
                category: category,
                amount: amount,
                date: date,
              };
            }
            return transaction;
          }),
        };
      }

    case REDUCER_ACTION_TYPE.RESET:
      return { ...state, initialData: state.initialData };
    default:
      return state;
  }
};
export const glogalContext = createContext<expenseState | undefined>(undefined);

type child = {
  children: ReactElement | ReactElement[];
};
const DataProvider = ({ children }: child): ReactElement => {
  const [expense, dispatch] = useReducer(reducer, initialState);

  const totalIncome = expense.initialData
    .slice()
    .filter((transaction) => transaction.type === "in")
    .reduce((prev, curr) => prev + curr.amount, 0);
  const totalSpent = expense.initialData
    .slice()
    .filter((transaction) => transaction.type === "out")
    .reduce((prev, curr) => prev + curr.amount, 0);

  const totalBalance = totalIncome - totalSpent;
  console.log(
    ` total income${totalIncome} total spent  ${totalSpent} total balance ${totalBalance}`
  );
  const [isOptionOpen, setIsOptionOpen] = useState<
    string | number | boolean | null
  >(null);
  const [isComfirmDeleteOpen, setIsComfirmDeleteOpen] = useState<
    string | number | boolean | null
  >(null);
  const [isEditing, setIsEditing] = useState<string | number | null>(null);

  return (
    <glogalContext.Provider
      value={{
        expense,
        dispatch,
        totalIncome,
        totalSpent,
        totalBalance,
        isOptionOpen,
        setIsOptionOpen,
        isComfirmDeleteOpen,
        setIsComfirmDeleteOpen,
        isEditing,
        setIsEditing,
      }}
    >
      {children}
    </glogalContext.Provider>
  );
};
export default DataProvider;
