// 色は sonner の CSS 変数で当てる（レイヤー外の CSS に Tailwind utilities が負けるため）。
import type { CSSProperties } from "react";
import { Toaster as SonnerToaster } from "sonner";
import { useTheme } from "@/hooks/useTheme";

export const Toaster = () => {
  const { theme } = useTheme();

  return (
    <SonnerToaster
      theme={theme}
      position="bottom-center"
      style={
        {
          "--normal-bg": "var(--bg-raised)",
          "--normal-text": "var(--ink)",
          "--normal-border": "var(--line)",
          // sonner 2 は [data-sonner-toaster] に z-index: 999999999 を自前 CSS で当て、
          // Toaster の style を同じ要素の inline に載せる。 inline が勝つのでここで層を指定する。
          zIndex: "var(--z-toast)",
        } as CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "flex items-center gap-2",
        },
      }}
    />
  );
};
