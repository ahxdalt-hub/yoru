import { isValidElement, type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatIndex(index: number) {
  return String(index).padStart(2, "0");
}

export function nodeToText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(nodeToText).join("");
  }
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode; alt?: string };
    if (props.children !== undefined) return nodeToText(props.children);
    return typeof props.alt === "string" ? props.alt : "";
  }
  return "";
}
