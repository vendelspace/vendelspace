"use client";

import { useRef } from "react";
import { WaitlistForm } from "./waitlist-form";

export function WaitlistCta() {
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLInputElement>("#name")?.focus();
  }

  return (
    <>
      <div className="actions">
        {/* No checkout yet, so ordering also goes through the waitlist. */}
        <button type="button" className="btn btn-primary btn-cta" onClick={open}>
          Order your agent →
        </button>
        <button type="button" className="btn btn-outline btn-cta" onClick={open}>
          Join waitlist
        </button>
      </div>
      <dialog
        ref={dialog}
        className="modal"
        aria-labelledby="waitlist-title"
        // A click whose target is the dialog itself landed on the backdrop.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="modal-body">
          <div className="modal-head">
            <h3 id="waitlist-title">Join waitlist</h3>
            <button type="button" className="modal-close" onClick={() => dialog.current?.close()} aria-label="Close">
              ✕
            </button>
          </div>
          <WaitlistForm />
        </div>
      </dialog>
    </>
  );
}
