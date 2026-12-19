"use client";

import { useRef } from "react";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Study({ id, title, context, summary, children }) {
  const dialog = useRef(null);

  return (
    <article className="study">
      <div className={`illustration ${id}`} aria-hidden="true" />
      <p className="study-context">{context}</p>
      <h3>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-controls={id}
          onClick={() => dialog.current.showModal()}
        >
          {title} <PlusIcon />
        </button>
      </h3>
      <p>{summary}</p>
      <dialog
        id={id}
        ref={dialog}
        aria-labelledby={`${id}-title`}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="study-body">
          <button type="button" aria-label="Close" onClick={() => dialog.current.close()}>
            <XMarkIcon />
          </button>
          <p className="context">{context}</p>
          <h3 id={`${id}-title`}>{title}</h3>
          {children}
        </div>
      </dialog>
    </article>
  );
}
