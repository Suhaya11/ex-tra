
import useExpenses from './useExpenses';

const Sort = () => {
      const {
   
    dispatch,

    setIsLoading,
  } = useExpenses()
  return (
    
      <div className=" flex justify-end pr-4 mb-2 w-full text-right"><span className='font-bold inline-block mr-2'>Sort by</span>
          <select
              name="sort"
              id="sort"
              onChange={(e) => {
                // Only dispatch actions that don't require a payload/currency
                const actionType = e.target.value as "BY_NAME" | "BY_DATE" | "BY_CATEGORY" | "BY_AMOUNT";
                dispatch({ type: actionType });
                 setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
              }}
          >
           
            <option value="BY_NAME">name</option>
            <option value="BY_DATE">date</option>
            <option value="BY_CATEGORY">category</option>
            <option value="BY_AMOUNT">Amount</option>
          </select>
        </div>
  )
}

export default Sort
