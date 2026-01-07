import {
  ReactElement,
  useReducer,
  createContext,
  useState,

} from "react";
// import { useNavigate } from "react-router";

export interface expense {
  name: string;
  type: string;
  category: string;
  amount: number;
  date: Date;
  id: string | number;
}
export interface expenseState {
  signDispatch: React.ActionDispatch<[action: signActionType]>;
  signState: User[];
  myUsers: User[];
  expense: stateType;
  dispatch: React.Dispatch<ActionType>;
  totalIncome: number;
  totalSpent: number;
  totalBalance: number;
  isLoading: boolean;
  setIsLoading: React.Dispatch<
    React.SetStateAction< boolean>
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
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}
const localData: User = JSON.parse(
  localStorage.getItem("current-ex-tra-user") as string
);

const initialData: expense[] = localData?.userState?.initialData
  ? localData?.userState?.initialData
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
  CHANGE_CURRENCY: "CHANGE_CURRENCY",SET_USER_DATA:'SET_USER_DATA'
} as const;
export type ActionType = 
  | { type: "ADD" | "EDIT" | "DELETE"; payload: expense }
  | { type: "SET_USER_DATA"; payload: stateType } // Payload is the WHOLE state
  | { type: "CHANGE_CURRENCY"; currency: string }
  | { type: "RESET" | "BY_NAME" | "BY_DATE" | "BY_CATEGORY" | "BY_AMOUNT" | "LIGHT" | "DARK"; payload?:string};

export type stateType = {
  initialData: expense[];
  currancy: string;
  screenMode: "light" | "dark";
  sort: "name" | "date" | "category";
  isLoading: boolean;
};
const initialState: stateType = {
  initialData,
  currancy: localData?.userState?.currancy || "$",
  screenMode: localData?.userState?.screenMode || "light",
  sort: localData?.userState?.sort || "date",
  isLoading:true
};
const reducer = (state: stateType, action: ActionType): stateType => {
  const allUser: User[] = JSON.parse(
    localStorage.getItem("ex-tra-Users") as string
  );
  const LoggedUser: User = JSON.parse(
    localStorage.getItem("current-ex-tra-user")!
  );

  switch (action.type) {
    case REDUCER_ACTION_TYPE.ADD: {
      if (!action.payload ) return { ...state };
      const updatedExpense = [action.payload, ...state.initialData];

      const newState = { ...state, initialData: updatedExpense };

      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );

      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );
      return newState;
    }
    case REDUCER_ACTION_TYPE.DELETE: {
      if (!action.payload )
        throw new Error("cannot delete item that does not exist");
      else {
        const { id } = action.payload;

        const filteredTransacs = state.initialData.filter(
          (transaction) => transaction.id !== id
        );
        const newState = { ...state, initialData: filteredTransacs };
        const updatedAllUsers = allUser?.map((user) =>
          user.email === LoggedUser.email
            ? { ...user, userState: newState }
            : user
        );

        localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
        localStorage.setItem(
          "current-ex-tra-user",
          JSON.stringify({ ...LoggedUser, userState: newState })
        );
        return newState;
      }
    }
    case REDUCER_ACTION_TYPE.EDIT:
      if (!action.type )
        throw new Error("invalid reference to transaciton that doe not exist");
      else {
        const { id, date, name, type, amount, category } = action.payload;

        const newState = {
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

        const updatedAllUsers = allUser?.map((user) =>
          user.email === LoggedUser.email
            ? { ...user, userState: newState }
            : user
        );

        localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
        localStorage.setItem(
          "current-ex-tra-user",
          JSON.stringify({ ...LoggedUser, userState: newState })
        );
        return newState;
      }

    case REDUCER_ACTION_TYPE.RESET: {
      const newState = { ...state, initialData: [] };
      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );
      return newState;
    }
    case REDUCER_ACTION_TYPE.SORT_BY_NAME: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => a.name.charCodeAt(0) - b.name.charCodeAt(0));

      const newState = { ...state, initialData: [...sortedArray] };
      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );

      return newState;
    }
    case REDUCER_ACTION_TYPE.SORT_BY_DATE: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => b.date.getTime() - a.date.getTime());
      const newState = { ...state, initialData: [...sortedArray] };
      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );

      return newState;
    }
    case REDUCER_ACTION_TYPE.SORT_BY_CATEGORY: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => a.category.charCodeAt(0) - b.category.charCodeAt(0));
      const newState = { ...state, initialData: [...sortedArray] };
      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );
      return newState;
    }

    case REDUCER_ACTION_TYPE.SORT_BY_AMOUNT: {
      const sortedArray = state.initialData
        .slice()
        .sort((a, b) => b.amount - a.amount);
      const newState = { ...state, initialData: [...sortedArray] };
      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );
      return newState;
    }
    case REDUCER_ACTION_TYPE.DARK: {
      const newState = { ...state, screenMode: "dark" };

      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );
      return { ...state, screenMode: "dark" };
    }
    case REDUCER_ACTION_TYPE.LIGHT: {
      const newState = { ...state, screenMode: "light" };

      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );
      return { ...state, screenMode: "light" };
    }
    case REDUCER_ACTION_TYPE.CHANGE_CURRENCY: {
      if (!action.currency) return { ...state };

      const newState = { ...state, currancy: action.currency };

      const updatedAllUsers = allUser?.map((user) =>
        user.email === LoggedUser.email
          ? { ...user, userState: newState }
          : user
      );
      localStorage.setItem("ex-tra-Users", JSON.stringify(updatedAllUsers));
      localStorage.setItem(
        "current-ex-tra-user",
        JSON.stringify({ ...LoggedUser, userState: newState })
      );
      return newState;
    }
      case REDUCER_ACTION_TYPE.SET_USER_DATA:{
      if (!action.payload) return state
      const newState = {...state,initialData:action.payload.initialData} 
    
        return newState}
    default:
      return state;
  }
};

export type User = {
  fname?: string;
  lname?: string;
  sname?: string;
  email: string;
  password: string;
  userState?: stateType;
  isLoggedIn?: boolean;
};

// const firstUser: User = {
//   lname: "haladu",
//   sname: "yau",
//   fname: "sulaiman",
//   email: "suhaya@email.com",
//   password: "suhaya",
//   userState: {
//     initialData: [
//       {
//         name: "go",
//         amount: 222,
//         type: "in",
//         category: "general",
//         date: new Date(),
//         id: crypto.randomUUID(),
//       },
//     ],
//     currancy: "$",
//     screenMode: "light",
//     sort: "name",
//   },
//   isLoggedIn: false,
// };
const stored = localStorage.getItem("ex-tra-Users");
console.log(typeof stored);
const existing = JSON.parse(stored != 'undefined'&& stored !==null ? stored : "[]");
const myUsers: User[] = existing ? [...existing] : [];
const SIGN_REDUCER_ACTION_TYPE = {
  SIGNIN: "SIGNIN",
  SIGNUP: "SIGNUP",
  LOGOUT: "LOGOUT",
  DELETE_ACCOUNT: "DELETE_ACOUNT",
};
export type signActionType = {
  action: "SIGNIN" | "SIGNUP" | "LOGOUT" | "DELETE_ACOUNT";
  payload?: User;
};

const signReducer = (state: User[], action: signActionType): User[] => {
  switch (action.action) {
    case SIGN_REDUCER_ACTION_TYPE.SIGNUP: {
      if (!action.payload) return [...state];
      const { fname, lname, sname, email, password, userState } =
        action.payload;
      const stored = localStorage.getItem("ex-tra-Users")
      const existingUsers: User[] = JSON.parse(
        stored !== 'undefined' && stored ? stored : '[]'
      );
      if (!existingUsers.length) {
        localStorage.setItem(
          "ex-tra-Users",
          JSON.stringify([
            ...state,
            {
              sname,
              lname,
              fname,
              email,
              password,
              userState,
              isLoggedIn: true,
            },
          ])
        );
        
        localStorage.setItem(
          "current-ex-tra-user",
          JSON.stringify({
            fname,
            sname,
            lname,
            email,
            password,
            userState,
            isLoggedIn: true,
          })
        );
        return [
          ...state,
          { fname, sname, lname, email, password, userState, isLoggedIn: true },
        ];
      } else {
        if (existingUsers.filter((user) => user.email === email).length) {
          localStorage.setItem(
            "ex-tra-error",
            `${new Error("user Alrady Exists")}`
          );
          return [...state];
        }
        // continue here and make sure existing user whare not added to the list
        localStorage.setItem(
          "current-ex-tra-user",
          JSON.stringify({
            fname,
            sname,
            lname,
            email,
            password,
            userState,
            isLoggedIn: true,
          })
        );
        existingUsers.map((user) => (user.isLoggedIn = false));
        localStorage.setItem(
          "ex-tra-Users",
          JSON.stringify([
            ...state,
            ...existingUsers,
            {
              sname,
              lname,
              fname,
              email,
              password,
              userState,
              isLoggedIn: true,
            },
          ])
        );
        return [
          ...state,
          ...existingUsers,
          { fname, sname, lname, email, password, userState, isLoggedIn: true },
        ];
      }
    }
    case SIGN_REDUCER_ACTION_TYPE.SIGNIN: {
      if (!action.payload) return [...state];
      const { email, password } = action.payload;
      return [
        ...state,
        ...state.map((user) => {
          if (user.email === email && user.password === password) {
            localStorage.setItem(
              "current-ex-tra-user",
              JSON.stringify({ ...user, isLoggedIn: true })
            );
            return { ...user, isLoggedIn: true };
          } else return user;
        }),
      ];
    }
    case SIGN_REDUCER_ACTION_TYPE.LOGOUT: {
      if (!action.payload) throw new Error("sign in before trying to sign out");
      const { email, password } = action.payload;
      localStorage.removeItem("current-ex-tra-user");
      return [
        ...state,
        ...state.map((user) => {
          if (user.email === email && user.password === password) {
            
           
            return { ...user, isLoggedIn: false };
          } else return user;
        }),
      ];
    }
    case SIGN_REDUCER_ACTION_TYPE.DELETE_ACCOUNT: {
      if (!action.payload)
        throw new Error("How you can delete account that does not exist ?");
      const { email } = action.payload;
      const filteredUSers = state.filter(
        (account) =>
          account.email !== email
         
      );
      return [...filteredUSers];
    }

    default:
      return [...state];
  }
};
export const glogalContext = createContext<expenseState | undefined>(undefined);

type child = {
  children: ReactElement | ReactElement[];
};
const DataProvider = ({ children }: child): ReactElement => {
  const [expense, dispatch] = useReducer(reducer, initialState, () => {
    const LoggedUser: User = JSON.parse(
      localStorage.getItem("current-ex-tra-user") || "{}"
    );
    return (
      (LoggedUser.userState as stateType) || {
        initialData: [],
        currancy: "$",
        screenMode: "light",
        sort: "date",
      }
    );
  });
  const [signState, signDispatch] = useReducer(signReducer, myUsers);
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

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const isTher = localStorage.getItem('current-ex-tra-user');
    const user:User = JSON.parse(isTher ? isTher : '{}')
    if(user.isLoggedIn
    ) return true
    else return false
  });
  const [isLoading,setIsLoading]= useState<boolean >(true)
  // const navigate = useNavigate()
  // useEffect(
  //   () =>{
  //     const isthere = localStorage.getItem("current-ex-tra-user");
  //     if (isthere && isthere != 'undefined' ){
  //       setIsLoggedIn(true)
     
        
  //       setTimeout(() => {
  //         setIsLoading(false)
  //       }, 2000);
  //     }
  //   else {
  //       setIsLoggedIn(true)
  //       navigate('/login')
  //       setTimeout(() => {
  //         setIsLoading(false)
  //       }, 2000);
  //   }
  //   },
  //   []
  // );
  return (
    <glogalContext.Provider
      value={{
        isLoading,setIsLoading,
        isLoggedIn,
        setIsLoggedIn,
        expense,
        dispatch,
        signState,
        signDispatch,
        myUsers,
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
