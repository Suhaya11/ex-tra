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
  isLight: boolean | undefined;
}
const localData: stateType = JSON.parse(
  localStorage.getItem("transactions") as string
);

const initialData: expense[] = localData.initialData?.length
  ? localData.initialData
  : [];
// const initialData: expense[] = [
//   {
//     name: "school fee",
//     type: "out",
//     category: "education",
//     amount: 33,
//     date: new Date(),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "in",
//     category: "education",
//     amount: 33,
//     date: new Date("12/21/2021"),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "out",
//     category: "education",
//     amount: 330,
//     date: new Date("12/21/2021"),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "in",
//     category: "education",
//     amount: 330,
//     date: new Date("12/21/2021"),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "in",
//     category: "education",
//     amount: 33,
//     date: new Date("12/21/2022"),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "in",
//     category: "education",
//     amount: 33,
//     date: new Date("12/21/2023"),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "in",
//     category: "education",
//     amount: 33,
//     date: new Date("12/21/2023"),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "in",
//     category: "education",
//     amount: 33,
//     date: new Date("12/21/2024"),
//     id: crypto.randomUUID(),
//   },
//   {
//     name: "school fee",
//     type: "in",
//     category: "education",
//     amount: 33,
//     date: new Date("12/21/2025"),
//     id: crypto.randomUUID(),
//   },
// ];

const REDUCER_ACTION_TYPE = {
  ADD: "ADD",
  EDIT: "EDIT",
  DELETE: "DELETE",
  RESET: "RESET",
  SORT_BY_NAME: "BY_NAME",
  SORT_BY_DATE: "BY_DATE",
  SORT_BY_CATEGORY: "BY_CATEGORY",
  SORT_BY_AMOUNT: "BY_AMOUNT",
  DARK: "DARK",
  LIGHT: "LIGHT",
  CHANGE_CURRENCY: "CHANGE_CURRENCY",
};
export type ActionType = {
  type:
    | "ADD"
    | "EDIT"
    | "DELETE"
    | "CHANGE_CURRENCY"
    | "RESET"
    | "BY_NAME"
    | "BY_DATE"
    | "BY_CATEGORY"
    | "BY_AMOUNT"
    | "LIGHT"
    | "DARK";
  payload?: expense;
  // payload for CHANGE_CURRENCY
  currency?: string;
};
type stateType = {
  initialData: expense[];
  currancy: string;
  screenMode: "light" | "dark";
  sort: "name" | "date" | "category";
};
const initialState: stateType = {
  initialData,
  currancy: localData.currancy || "$",
  screenMode: localData.screenMode || "light",
  sort: localData.sort || "date",
};
const reducer = (state: stateType, acion: ActionType): stateType => {
  switch (acion.type) {
    case REDUCER_ACTION_TYPE.ADD:
      if (!acion.payload) return { ...state };
      localStorage.setItem(
        "transactions",
        JSON.stringify({
          ...state,
          initialData: [acion.payload, ...state.initialData],
        })
      );
      return { ...state, initialData: [acion.payload, ...state.initialData] };
    case REDUCER_ACTION_TYPE.DELETE:
      if (!acion.payload)
        throw new Error("cannot delete item that does not exist");
      else {
        const { id } = acion.payload;

        const filteredTransacs = state.initialData.filter(
          (transaction) => transaction.id !== id
        );
        localStorage.setItem(
          "transactions",
          JSON.stringify({ ...state, initialData: [...filteredTransacs] })
        );
        return { ...state, initialData: [...filteredTransacs] };
      }
    case REDUCER_ACTION_TYPE.EDIT:
      if (!acion.payload)
        throw new Error("invalid reference to transaciton that doe not exist");
      else {
        const { id, date, name, type, amount, category } = acion.payload;
        localStorage.setItem(
          "transactions",
          JSON.stringify({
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
          })
        );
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
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, initialData: [] })
      );
      return { ...state, initialData: [] };
    case REDUCER_ACTION_TYPE.SORT_BY_NAME: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => a.name.charCodeAt(0) - b.name.charCodeAt(0));
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, initialData: [...sortedArray] })
      );
      return { ...state, initialData: [...sortedArray] };
    }
    case REDUCER_ACTION_TYPE.SORT_BY_DATE: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => b.date.getTime() - a.date.getTime());
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, initialData: [...sortedArray] })
      );
      return { ...state, initialData: [...sortedArray] };
    }
    case REDUCER_ACTION_TYPE.SORT_BY_CATEGORY: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => a.category.charCodeAt(0) - b.category.charCodeAt(0));
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, initialData: [...sortedArray] })
      );
      return { ...state, initialData: [...sortedArray] };
    }
    case REDUCER_ACTION_TYPE.SORT_BY_AMOUNT: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => b.amount - a.amount);
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, initialData: [...sortedArray] })
      );
      return { ...state, initialData: [...sortedArray] };
    }
    case REDUCER_ACTION_TYPE.DARK:
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, screenMode: "dark" })
      );
      return { ...state, screenMode: "dark" };
    case REDUCER_ACTION_TYPE.LIGHT:
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, screenMode: "light" })
      );
      return { ...state, screenMode: "light" };
    case REDUCER_ACTION_TYPE.CHANGE_CURRENCY:
      if (!acion.currency) return { ...state };
      localStorage.setItem(
        "transactions",
        JSON.stringify({ ...state, currancy: acion.currency })
      );
      return { ...state, currancy: acion.currency };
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
  // console.log(
  //   ` total income${totalIncome} total spent  ${totalSpent} total balance ${totalBalance}`
  // );
  const [isOptionOpen, setIsOptionOpen] = useState<
    string | number | boolean | null
  >(null);
  const [isComfirmDeleteOpen, setIsComfirmDeleteOpen] = useState<
    string | number | boolean | null
  >(null);
  const [isEditing, setIsEditing] = useState<string | number | null>(null);
  const isLight = expense.screenMode === "light";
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
        isLight,
      }}
    >
      {children}
    </glogalContext.Provider>
  );
};
export default DataProvider;
