"use client";

import { useState, type ReactNode } from "react";
import { assetUrl, uploadImage } from "@/lib/api";
import { AlertIcon, CheckCircleIcon, ImageIcon, UploadIcon } from "./icons";

export const inputClass =
  "w-full rounded-xl border border-neutral-200 bg-neutral-50/60 px-4 py-3 text-sm text-neutral-900 shadow-sm transition placeholder:text-neutral-400 hover:border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-900/10";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-neutral-500">{description}</p>}
      </div>
      {actions}
    </div>
  );
}

export function Card({
  title,
  description,
  actions,
  children,
  className = "",
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-sm md:p-7 ${className}`}>
      {(title || actions) && (
        <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            {title && <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>}
            {description && <p className="mt-1 text-sm text-neutral-500">{description}</p>}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}

export function Field({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-neutral-800">
        {label}
      </label>
      {children}
      {hint && <p className="mt-2 text-xs leading-relaxed text-neutral-500">{hint}</p>}
    </div>
  );
}

export function Alert({ type, children }: { type: "success" | "error"; children: ReactNode }) {
  const isError = type === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm ${
        isError ? "border-red-200 bg-red-50 text-red-700" : "border-emerald-200 bg-emerald-50 text-emerald-800"
      }`}
    >
      {isError ? <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" /> : <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0" />}
      <span className="leading-relaxed">{children}</span>
    </div>
  );
}

export function Button({
  children,
  variant = "primary",
  type = "button",
  disabled,
  onClick,
  size = "md",
  title,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  title?: string;
}) {
  const variants = {
    primary: "bg-neutral-900 text-white shadow-sm hover:bg-neutral-800",
    secondary: "border border-neutral-200 bg-white text-neutral-800 shadow-sm hover:border-neutral-300 hover:bg-neutral-50",
    danger: "border border-red-200 bg-white text-red-600 shadow-sm hover:bg-red-50",
    ghost: "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900",
  };
  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm",
  };
  return (
    <button
      type={type}
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </button>
  );
}

// Image picker with preview and drag-free upload. Uploads right away and stores the path.
export function ImageUploader({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (path: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <Field label={label} hint={hint}>
      <div className="flex flex-col gap-5 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 p-5 sm:flex-row sm:items-center">
        <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={assetUrl(value)} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-1 text-neutral-400">
              <ImageIcon className="h-7 w-7" />
              <span className="text-xs">No image</span>
            </div>
          )}
        </div>
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-neutral-600">
            {value ? "Looking good. You can replace it at any time." : "Upload an image from your computer."}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800">
              <UploadIcon className="h-4 w-4" />
              {uploading ? "Uploading..." : value ? "Change image" : "Choose image"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="sr-only"
                disabled={uploading}
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
            {value && (
              <Button variant="ghost" size="sm" onClick={() => onChange("")}>
                Remove
              </Button>
            )}
          </div>
        </div>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </Field>
  );
}
