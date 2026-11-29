"use client"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

type RestoreConfirmationDialogProps = {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  itemType: "workspace" | "project" | "issue" | "attachment"
  itemName: string
  onConfirm: () => void
  isRestoring: boolean
}

export default function RestoreConfirmationDialog({
  isOpen,
  onOpenChange,
  itemType,
  itemName,
  onConfirm,
  isRestoring,
}: RestoreConfirmationDialogProps) {
  const typeLabel = itemType.charAt(0).toUpperCase() + itemType.slice(1)

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md overflow-hidden rounded-xl border border-[#262626] bg-[#151515] p-0 text-[#EDEDED] shadow-none">
        <AlertDialogHeader className="px-6 pt-6">
          <AlertDialogTitle className="text-[16px] font-medium text-[#EDEDED]">
            Restore {typeLabel}?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[13px] leading-relaxed text-[#929292]">
            Are you sure you want to restore{" "}
            <span className="font-medium text-[#EDEDED]">&ldquo;{itemName}&rdquo;</span>?
            This item will be removed from the Archive and restored to its active views.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-4 border-t border-[#262626] px-6 py-4">
          <AlertDialogCancel
            disabled={isRestoring}
            className="h-9 rounded-lg border border-[#262626] bg-[#202020] px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#666666] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6]"
          >
            Cancel
          </AlertDialogCancel>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isRestoring}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-[#299DE6]/50 bg-[#299DE6]/15 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:border-[#299DE6] hover:bg-[#299DE6]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DE6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isRestoring ? "Restoring..." : "Restore item"}
          </button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
