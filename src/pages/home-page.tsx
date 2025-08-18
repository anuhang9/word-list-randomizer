import { Button } from "@/components/ui/button";
import { Bookmark, Shuffle } from "lucide-react";
import { useState } from "react";

export const HomePage = () => {

  const [textAreaValue, setTextareaValue] = useState("");
  const [wordArr, setWordArr] = useState<string[]>([]);

  const handleKeyDown = (evt: React.KeyboardEvent<HTMLInputElement>) => {
    if (evt.key === "Enter") {
      if (!textAreaValue) return;
      if (wordArr.includes(textAreaValue)) return;
      setWordArr((preValue) => [...preValue, textAreaValue]);
      setTextareaValue("");
    }
  };

//Fisher–Yates shuffle (most common algorithm)
  const shuffleArray = (arr: string[]): string[] => {
    const copy = [...arr]; // copy so we don't mutate state directly
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const handleRandomize = () => {
    setWordArr((prev) => shuffleArray(prev));
  };

  const handleSave =()=>{
    if(!textAreaValue) return;
    
  }

  return (
    <div>
      <div className="flex flex-col justify-center">
        <h2 className="text-2xl font-semibold p-1 my-2">
          Enter the word for randomize.
        </h2>
        <input
          type="text"
          className="border-2 border-black resize-none p-2 focus:outline-1 focus:outline-black rounded-xs min-w-80"
          placeholder="write your word for randomize . . ."
          onKeyDown={handleKeyDown}
          onChange={(evt) => setTextareaValue(evt.target.value)}
          value={textAreaValue}
        />
        <div>
          <div>
            {wordArr.map((value, index) => {
              return (
                <div className="flex" key={index}>
                  <p>
                    <span className="font-bold">{index + 1}. </span>
                    <span className="text-gray-800">{value}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <Button className="m-2 w-32 cursor-pointer" onClick={handleRandomize}>
            <Shuffle /> Randomize
          </Button>
          <Button className="m-2 w-32 cursor-pointer" onClick={handleSave}>
            <Bookmark /> Save
          </Button>
        </div>
      </div>
      {
        // list of random word
      }
    </div>
  );
};
