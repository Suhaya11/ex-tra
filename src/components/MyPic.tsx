import myPic from "../assets/myPic.jpg";
type myProps = {
    isSetting:boolean
}
const MyPic = ({isSetting}:myProps) => {
  return (
     <div className="flex justify-center min-w-10 min-h-30">
          <img
            className={isSetting ? "border w-50 h-50 rounded-full object-cover" : "border w-100 h-100 rounded-full object-cover"}
            loading="lazy"
            src={myPic}
            alt="suhaya's picture"
          />
        </div>
  )
}

export default MyPic
