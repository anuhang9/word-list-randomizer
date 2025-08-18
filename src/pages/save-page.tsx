import { DeleteIcon, Recycle, RecycleIcon, Shuffle } from "lucide-react"

export const SavePage =()=>{
    return(
        <div className="flex flex-col">
            <span className="border border-gray-400 p-2 m-2 w-96 text-left rounded-md font-semibold cursor-pointer hover:bg-gray-100"><button>note 1</button><button className="relative left-60 top-0.5 cursor-pointer border hover:bg-gray-200 p-1 rounded-sm  mx-2"><DeleteIcon size={20}/></button><button className="relative left-60 top-0.5 cursor-pointer border hover:bg-gray-200 p-1 rounded-sm mx-2"><Shuffle size={20}/></button></span>
            {
                <div className="flex">
                  <p className="mx-5">
                    <span className="font-bold">1. </span>
                    <span className="text-gray-800">value</span>
                  </p>
                </div>
            }
        </div>
    )
}