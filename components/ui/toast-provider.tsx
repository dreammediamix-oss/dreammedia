"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      richColors
      theme="dark"
      toastOptions={{
        style: {
          background: "#141414",
          border: "1px solid rgba(212,175,55,0.25)",
          color: "#FFFFFF"
        }
      }}
    />
  );
}
