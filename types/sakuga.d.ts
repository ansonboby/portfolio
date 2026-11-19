import type { DetailedHTMLProps, HTMLAttributes } from "react";

type SakugaProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  variant?: "secondary";
  type?: "button" | "submit";
  disabled?: boolean;
  duration?: number;
  message?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": SakugaProps & { ref?: React.Ref<HTMLElement> };
      "sakuga-toast": SakugaProps & { ref?: React.Ref<HTMLElement> };
    }
  }
}

export {};
