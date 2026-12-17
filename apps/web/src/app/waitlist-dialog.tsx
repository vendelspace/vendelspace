"use client";

import { WaitlistForm } from "./waitlist-form";

const ID = "waitlist-dialog";

export function JoinButton({ className, children }: { className?: string; children: React.ReactNode }) {
  function open() {
    const dialog = document.getElementById(ID) as HTMLDialogElement;
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>("#name")?.focus();
  }

  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}

// Rendered once per page; every JoinButton opens this one.
export function WaitlistDialog() {
  return (
    <dialog
      id={ID}
      className="modal"
      aria-labelledby="waitlist-title"
      // A click whose target is the dialog itself landed on the backdrop.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="modal-body">
        <div className="modal-head">
          <h3 id="waitlist-title">Join waitlist</h3>
          <form method="dialog">
            <button className="modal-close" aria-label="Close">
              ✕
            </button>
          </form>
        </div>
        <WaitlistForm />
      </div>
    </dialog>
  );
}
