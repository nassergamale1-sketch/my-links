"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, Share2, X } from "lucide-react";
import { site, ui, type Lang } from "@/config/site";
import { CopyButton } from "./CopyButton";

// Always the published address, so a QR code scanned from localhost still works.
const shareUrl = `${site.url}/`;

const noop = () => () => {};
const canShare = () => typeof navigator.share === "function";

export function ShareDialog({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const nativeShare = useSyncExternalStore(noop, canShare, () => false);

  const open = () => {
    setOpened(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const share = () => navigator.share({ title: site.name[lang], url: shareUrl }).catch(() => {}); // cancelled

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
          {opened && (
            <div className="rounded-xl bg-white p-5">
              <QRCodeSVG value={shareUrl} title={shareUrl} size={240} level="M" fgColor="#0a0a0a" className="h-auto w-full" />
            </div>
          )}
          <p className="break-all text-center text-sm text-mute"><bdi>{shareUrl.replace(/^https:\/\//, "")}</bdi></p>
          <CopyButton getText={() => shareUrl} label={ui.copyLink[lang]} lang={lang} className="btn btn-primary w-full" />
          {nativeShare && (
            <button type="button" className="btn w-full" onClick={share}>
              <Share2 size={18} aria-hidden />{ui.shareVia[lang]}
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
