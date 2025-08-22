import type { SaveItem } from "@/App";
import { DeleteIcon, Shuffle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface SavePageProps {
  saveList: SaveItem[];
  handleDeleteSaveItem: (index: number) => void;
  handleShuffleSaveItem: (index: number) => void;
}

export const SavePage = ({
  saveList,
  handleDeleteSaveItem,
  handleShuffleSaveItem,
}: SavePageProps) => {
  return (
    <>
      {saveList.length < 1 ? (
        <>
          <p className="font-bold text-2xl">Empty list</p>
          <p className="text-gray-500 my-3">
            Add some data in your list form home page.
          </p>
        </>
      ) : (
        saveList.map((value, index) => {
          return (
            <div className="flex flex-col" key={index}>
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue="item-1"
              >
                <AccordionItem value="item-1">
                  <div className="flex items-center">
                    <AccordionTrigger className="cursor-pointer text-2xl">
                      <span className="font-bold">{index + 1}.</span>
                      {value.saveNameValue}
                    </AccordionTrigger>
                    <div className="mt-3">
                      <button
                        className="cursor-pointer mx-2"
                        onClick={() => handleDeleteSaveItem(index)}
                      >
                        <DeleteIcon size={20} />
                      </button>
                      <button
                        className="cursor-pointer mx-2"
                        onClick={() => handleShuffleSaveItem(index)}
                      >
                        <Shuffle size={20} />
                      </button>
                    </div>
                  </div>
                  {value.value.map((val, ind) => {
                    return (
                      <div key={ind}>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                          <p>{val}</p>
                        </AccordionContent>
                      </div>
                    );
                  })}
                </AccordionItem>
              </Accordion>
            </div>
          );
        })
      )}
    </>
  );
};
