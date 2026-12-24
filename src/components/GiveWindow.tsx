"use client";

import Link from "next/link";
import { useRef } from "react";
import GiveWords from "@/components/GiveWords";
import { site } from "@/data/site";

/** Opens the give window over the page. Without scripts, or with a modified click, the link goes to the give page. */
export default function GiveWindow() {
  const box = useRef<HTMLDialogElement>(null);
  const { label, title, close } = site.give;
  return (
    <>
      <Link
        href="/give/"
        className="give text-link"
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || !box.current?.showModal) return;
          event.preventDefault();
          box.current.showModal();
        }}
      >
        {label}
      </Link>
      <dialog
        ref={box}
        className="window"
        aria-labelledby="give-window"
        onClick={(event) => {
          if (event.target === box.current) box.current?.close();
        }}
      >
        <div className="window-in">
          <h2 id="give-window">{title}</h2>
          <GiveWords />
          <button type="button" className="button" onClick={() => box.current?.close()}>
            {close}
          </button>
        </div>
      </dialog>
    </>
  );
}
