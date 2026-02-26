import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Empreendimento } from '@/types/empreendimento'

interface DeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  empreendimento: Empreendimento | null
  onConfirm: (id: number) => Promise<void>
}

export function DeleteDialog({
  open,
  onOpenChange,
  empreendimento,
  onConfirm,
}: DeleteDialogProps) {
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    if (!empreendimento) return
    setDeleting(true)
    try {
      await onConfirm(empreendimento.id)
      onOpenChange(false)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Confirmar Exclusão</DialogTitle>
          <DialogDescription>
            Tem certeza que deseja excluir o empreendimento{' '}
            <strong>{empreendimento?.nome}</strong>? Esta ação não pode ser
            desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={deleting}
          >
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Excluindo...' : 'Excluir'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
