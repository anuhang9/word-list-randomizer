import { Button } from "@/components/ui/button";
import { Bookmark, RotateCcw, Shuffle, X } from "lucide-react";

interface HomePageProps {
  handleRandomize: () => void;
  handleSave: () => void;
  handleReset: () => void;
  handleSaveFinal: () => void;
  handlCloseSaveInput: () => void;
  handleKeyDown: (evt: React.KeyboardEvent<HTMLInputElement>) => void;
  textAreaValue: string;
  wordArr: string[];
  setTextareaValue: React.Dispatch<React.SetStateAction<string>>;
  setSaveNameValue: React.Dispatch<React.SetStateAction<string>>;
  isClose: boolean;
  saveNameValue: string;
}

export const HomePage = ({
  handleRandomize,
  handleSave,
  handlCloseSaveInput,
  handleKeyDown,
  textAreaValue,
  wordArr,
  setTextareaValue,
  isClose,
  saveNameValue,
  handleSaveFinal,
  setSaveNameValue,
  handleReset,
}: HomePageProps) => {
  return (
    <div className="overflow-hidden">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-2xl font-semibold p-1 my-2">
          Enter the word for randomize.
        </h2>
        <input
          type="text"
          className="border-2 border-black resize-none p-2 focus:outline-1 focus:outline-black rounded-md w-80"
          placeholder="write your word for randomize . . ."
          onKeyDown={handleKeyDown}
          onChange={(evt) => setTextareaValue(evt.target.value)}
          value={textAreaValue}
        />
        <div>
          <div>
            {wordArr.map((value, index) => {
              return (
                <div key={index}>
                  <p>
                    <span className="font-bold">{index + 1}. </span>
                    <span className="text-gray-800">{value}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap justify-center">
          <Button
            disabled={wordArr.length < 2}
            className="m-2 w-28 cursor-pointer"
            onClick={handleRandomize}
          >
            <Shuffle /> Randomize
          </Button>
          <Button
            disabled={wordArr.length < 2}
            className="m-2 w-28 cursor-pointer"
            onClick={handleSave}
          >
            <Bookmark /> Save
          </Button>
          <Button
            disabled={wordArr.length < 2}
            className="m-2 w-28 cursor-pointer"
            onClick={handleReset}
          >
            <RotateCcw /> Reset
          </Button>
        </div>
      </div>
      <div
        className={`absolute top-0 left-0 h-screen w-screen overflow-hidden bg-gray-800/80 flex items-center justify-center backdrop-blur-xl ${
          isClose ? "flex" : "hidden"
        }`}
      >
        <div className="bg-white rounded-md p-3 m-3 w-96 h52 flex items-center justify-center flex-col">
          <button
            className="relative -top-2 cursor-pointer left-44"
            onClick={handlCloseSaveInput}
          >
            <X />
          </button>
          <h2 className="font-bold">Enter the Name</h2>
          <input
            type="text"
            className="border border-black resize-none p-2 focus:outline-1 focus:outline-black rounded-md min-w-80 m-4"
            maxLength={7}
            value={saveNameValue}
            onChange={(evt) => setSaveNameValue(evt.target.value)}
            placeholder="Write name for save . . ."
          />
          <Button
            className="m-3 w-32 cursor-pointer"
            onClick={handleSaveFinal}
            disabled={saveNameValue.length < 1}
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};
