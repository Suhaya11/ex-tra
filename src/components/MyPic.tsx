import myPic from "../assets/myPic.jpg";
type myProps = {
    isSetting:boolean
}
const MyPic = ({isSetting}:myProps) => {
  return (
     <div className="flex justify-center min-w-10 min-h-30">
          <img
            className={isSetting ? "border max-[333px]:w-30 w-50 h-50 max-[333px]:h-30 rounded-full object-cover" : "border max-[333px]:w-60 max-[333px]:h-60 w-100 h-100 rounded-full object-cover"}
            loading="lazy"
            src={myPic}
            alt="suhaya's picture"
          />
        </div>
  )
}

export default MyPic
