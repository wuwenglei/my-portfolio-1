"use client";

import { useRef } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

const notes = {
  avatars: {
    title: "Body and hand motion from one camera",
    paragraphs: [
      "Our team built a system to animate a 3D avatar from video. One model estimated the pose of the body and another estimated the hands. When we put their predictions together, the hands could appear detached from the wrists.",
      "I aligned the two models’ camera parameters and coordinate systems, then adjusted the shoulders and elbows to connect the arms to the hands. I smoothed the motion across frames and filled brief gaps when a hand disappeared from view.",
      "The system combines body estimates from CameraHMR and hand estimates from Hamba in a single SMPL-X model.",
    ],
  },
  safety: {
    title: "Testing robot safety in simulation",
    paragraphs: [
      "A robot can put an object in the right place even if it hits something along the way. I saw this while testing robot arms in simulation.",
      "I built tests for vision-language-action models, which use camera images and language instructions to control the arm. I record whether the object reaches its destination and whether a collision occurs during the move.",
      "I also repeat the task with the path clear to check whether changes to the model affect its ability to do the original task.",
    ],
  },
};

export default function ProjectNote({ topic, children }) {
  const dialog = useRef(null);
  const note = notes[topic];
  return (
    <>
      <button
        type="button"
        className="note-link"
        aria-haspopup="dialog"
        aria-controls={topic}
        onClick={() => dialog.current.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        id={topic}
        aria-labelledby={topic + "-title"}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="note-body">
          <form method="dialog">
            <button type="submit" aria-label="Close">
              <XMarkIcon aria-hidden="true" />
            </button>
          </form>
          <h2 id={topic + "-title"}>{note.title}</h2>
          {note.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </dialog>
    </>
  );
}
