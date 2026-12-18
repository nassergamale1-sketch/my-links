"use client";

import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, X } from "lucide-react";
import { ui, type Lang } from "@/config/site";
import { CopyButton } from "./CopyButton";

export function ShareDialog({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Read at open time so the code is right on whichever domain the site runs.
  const [url, setUrl] = useState("");

  const open = () => {
    setUrl(window.location.origin + window.location.pathname);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="chip" onClick={open}>
        <QrCode size={18} aria-hidden />
        {ui.share[lang]}
      </button>
      <dialog
        ref={dialog}
        className="share"
        aria-labelledby="share-title"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="share-body">
          <div className="flex items-center justify-between gap-4">
            <h2 id="share-title" className="font-medium">{ui.shareTitle[lang]}</h2>
            <button type="button" className="chip" aria-label={ui.close[lang]} onClick={close}>
              <X size={18} aria-hidden />
            </button>
          </div>
          {url && (
            <div className="rounded-xl bg-white p-5">
              <QRCodeSVG value={url} title={url} size={240} level="M" fgColor="#050814" className="h-auto w-full" />
            </div>
          )}
          <CopyButton getText={() => url} label={ui.copyLink[lang]} lang={lang} className="btn btn-primary w-full" />
        </div>
      </dialog>
    </>
  );
}
