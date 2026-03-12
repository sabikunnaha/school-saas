import { useTheme } from "../../../context/ThemeContaxt";

const FeeSummaryCard = ({ title, value ,})=> {

  const  {darkMode }=useTheme();
 

  return (
    <div className={` p-2 border border-gray-300 text-center bg-gradient-to-r from-green-50 to-purple-50 ${darkMode? "bg-gray-700 text-gray-200":"bg-gray-50 text-gray-700"} `}>
      <p className="text-sm ">{title}</p>
      <h3 className=" text-base md:text-xl font-semibold  mt-1">
        ৳ {value.toLocaleString()}
      </h3>
    </div>
  );
}

export default FeeSummaryCard;