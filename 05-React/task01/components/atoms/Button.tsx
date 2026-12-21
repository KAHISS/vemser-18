import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  // Informe só em botões que alternam: vira aria-pressed.
  ativo?: boolean;
  rotulo?: string;
  desabilitado?: boolean;
};

export default function Button({
  children,
  onClick,
  ativo,
  rotulo,
  desabilitado = false,
}: ButtonProps) {
  const cores = ativo
    ? "bg-blue-600 text-white"
    : "bg-blue-100 text-blue-800 hover:bg-blue-200 alto-contraste:hover:bg-blue-100";

  // aria-disabled, e não disabled, para o botão não perder o foco do teclado
  // quando a fonte chega ao limite.
  return (
    <button
      type="button"
      onClick={desabilitado ? undefined : onClick}
      aria-pressed={ativo}
      aria-label={rotulo}
      aria-disabled={desabilitado || undefined}
      className={`rounded-md px-4 py-2 text-sm font-medium transition-colors alto-contraste:border alto-contraste:border-blue-200 alto-contraste:hover:underline aria-disabled:cursor-not-allowed aria-disabled:opacity-60 ${cores}`}
    >
      {children}
    </button>
  );
}
