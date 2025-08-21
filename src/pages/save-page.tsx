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
}

export const SavePage = ({ saveList }: SavePageProps) => {
  return (
    <>
      {saveList.map((value, index) => {
        return (
          <div className="flex flex-col" key={index}>
            <Accordion
              type="single"
              collapsible
              className="w-full"
              defaultValue="item-1"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger className="cursor-pointer text-2xl">
                  <span className="font-bold">{index + 1}.</span>
                  {value.saveNameValue}
                  <div>
                    <button className="cursor-pointer mx-2">
                      <DeleteIcon size={20} />
                    </button>
                    <button className="cursor-pointer mx-2">
                      <Shuffle size={20} />
                    </button>
                  </div>
                </AccordionTrigger>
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
      })}
    </>
  );
};
