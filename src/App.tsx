import { NavLink, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/home-page";
import { SavePage } from "./pages/save-page";
import { Bookmark, House } from "lucide-react";
import { useEffect, useState } from "react";

export interface SaveItem {
  saveNameValue: string;
  value: string[];
}

function App() {
  const [textAreaValue, setTextareaValue] = useState("");
  const [wordArr, setWordArr] = useState<string[]>([]);
  const [isClose, setIsClose] = useState(false);
  const [saveNameValue, setSaveNameValue] = useState("");

  //save page
  const [saveList, setSaveList] = useState<SaveItem[]>(() => {
    const data = localStorage.getItem("ahr-random-word-data");
    return data ? JSON.parse(data) : [];
  });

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

  const handleSave = () => {
    if (wordArr.length < 1) return;
    setIsClose(true);
  };

  const handleReset = () => {
    setWordArr([]);
  };

  const handlCloseSaveInput = () => {
    setIsClose(false);
  };

  const handleSaveFinal = () => {
    const existSameNameOfTopic = saveList.some(
      (item) => item.saveNameValue === saveNameValue
    );
    if (existSameNameOfTopic) {
      setSaveNameValue("");
      return;
    }
    setSaveList((prev) => [...prev, { value: [...wordArr], saveNameValue }]);
    setIsClose(false);
    setSaveNameValue("");
  };

  //save page
  const handleDeleteSaveItem = (index: number) => {
    setSaveList((preValue) => preValue.filter((_, ind) => ind !== index));
  };

  const handleShuffleSaveItem = (index: number) => {
    setSaveList((prev) =>
      prev.map((item, ind) =>
        ind == index ? { ...item, value: shuffleArray(item.value) } : item
      )
    );
  };

  useEffect(() => {
    localStorage.setItem("ahr-random-word-data", JSON.stringify(saveList));
  }, [saveList]);

  return (
    <>
      <div className="flex flex-col min-h-screen items-center">
        <div className="flex my-5">
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "m-2 cursor-pointer flex items-center  justify-center bg-black rounded-md text-white font-semibold p-2 w-40"
                : "m-2 cursor-pointer flex items-center  justify-center rounded-md text-black font-semibold p-2 w-40 border-2 border-black"
            }
            to={"/"}
          >
            <House /> Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "m-2 cursor-pointer flex items-center  justify-center bg-black rounded-md text-white font-semibold p-2 w-40"
                : "m-2 cursor-pointer flex items-center  justify-center rounded-md text-black font-semibold p-2 w-40 border-2 border-black"
            }
            to={"save"}
          >
            <Bookmark /> Save Items
          </NavLink>
        </div>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                handlCloseSaveInput={handlCloseSaveInput}
                handleSave={handleSave}
                handleRandomize={handleRandomize}
                handleKeyDown={handleKeyDown}
                textAreaValue={textAreaValue}
                wordArr={wordArr}
                setTextareaValue={setTextareaValue}
                isClose={isClose}
                saveNameValue={saveNameValue}
                handleSaveFinal={handleSaveFinal}
                setSaveNameValue={setSaveNameValue}
                handleReset={handleReset}
              />
            }
          />
          <Route
            path="/save"
            element={
              <SavePage
                saveList={saveList}
                handleDeleteSaveItem={handleDeleteSaveItem}
                handleShuffleSaveItem={handleShuffleSaveItem}
              />
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
