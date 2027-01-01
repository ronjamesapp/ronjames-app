import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { STYLE } from "@/lib/learn/rules";
import "./learn.css";
import "./bold.css";

const archivo = Archivo({ subsets: ["latin"], display: "swap", style: ["normal", "italic"], axes: ["wdth"], variable: "--font-learn" });

/** Puts the chosen look around a learning page. Change it with STYLE in lib/learn/rules.ts. */
export const Look = ({ children }: { children: ReactNode }) => <div className={`ln-look ln-${STYLE} ${archivo.variable}`}>{children}</div>;
