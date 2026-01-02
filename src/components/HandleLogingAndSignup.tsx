// import { createContext, ReactElement, useReducer } from "react";
// import { stateType } from "./DataProvider";

// type contextType = {
//   signState: User[];
//   signDispatch: React.ActionDispatch<[action: signActionType]>;
// };
// const signContext = createContext<contextType | undefined>(undefined);
// type child = {
//   children: ReactElement;
// };
// const SignDataPovider = ({ children }: child) => {
//   const [signState, signDispatch] = useReducer(reducer, myUsers);
//   return (
//     <signContext.Provider value={{ signDispatch, signState }}>
//       {children}
//     </signContext.Provider>
//   );
// };
// export default SignDataPovider;
