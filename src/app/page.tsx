"use client";
import { useSearchParams } from "next/navigation";
import { parseAsStringEnum, useQueryState } from "nuqs";
import { useRef } from "react";
import { Dialog, DialogRef } from "./Dialog";

export default function Home() {
    const dialogRef = useRef<DialogRef>(null);

  enum TabEnum {
  Tab1 = 'Tab1',
  Tab2 = 'Tab2',
  Tab3 = 'Tab3',
}
const tabParam = useSearchParams().get("tab");
const [tab, setTab] = useQueryState(
    "tab",
    parseAsStringEnum<TabEnum>(Object.values(TabEnum))
      .withDefault(TabEnum.Tab1)
      .withOptions({
        clearOnDefault: true,
      })
  );
  console.log("tab", tab);
  return (
    <div className="font-sans flex flex-col items-center justify-items-center min-h-screen p-8 pb-20 gap-4">
      <h1>{tab}</h1>
      <div className=" flex items-center gap-4">
        <button
        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
        onClick={() => setTab(TabEnum.Tab1)}
      >
        Tab 1
      </button>
      <button
        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
        onClick={() => setTab(TabEnum.Tab2)}
      >
        Tab 2
      </button>
      <button
        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
        onClick={() => setTab(TabEnum.Tab3)}
      >
        Tab 3
      </button>
      </div>
      <div>
        <button
        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
        onClick={() => {
          dialogRef.current?.open();
          console.log("open dialog");
          window.history.pushState({}, "", "/detail");
        }}
      >
        detail
      </button>
      <Dialog ref={dialogRef} />
      </div>
    </div>
  );
}
