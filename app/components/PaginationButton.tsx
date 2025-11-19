"use client"

import { ReactNode } from "react"

type PaginationButtonProps = {
  onClick: () => void
  disabled?: boolean
  isActive?: boolean
  children: ReactNode
  ariaLabel?: string
  ariaCurrentPage?: boolean
}

const PaginationButton = ({
  onClick,
  disabled = false,
  isActive = false,
  children,
  ariaLabel,
  ariaCurrentPage = false,
}: PaginationButtonProps) => {
  const baseStyles = "transition rounded-lg font-bold"
  
  
  const sizeStyles = "px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base"

  
  const colorStyles = isActive
    ? "bg-blue-950 text-white shadow"
    : "bg-blue-primary text-white hover:bg-blue-800"

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : ""

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-current={ariaCurrentPage ? "page" : undefined}
      className={`${baseStyles} ${sizeStyles} ${colorStyles} ${disabledStyles}`}
    >
      {children}
    </button>
  )
}

export default PaginationButton