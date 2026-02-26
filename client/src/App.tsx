import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { EmpreendimentoForm } from '@/components/empreendimento-form'
import { EmpreendimentoTable } from '@/components/empreendimento-table'
import { DeleteDialog } from '@/components/delete-dialog'
import { useEmpreendimentos } from '@/hooks/use-empreendimentos'
import { api } from '@/lib/api'
import type { Empreendimento, CreateEmpreendimentoDTO } from '@/types/empreendimento'

export function App() {
  const { empreendimentos, loading, error, refetch } = useEmpreendimentos()
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selected, setSelected] = useState<Empreendimento | null>(null)

  function handleNew() {
    setSelected(null)
    setFormOpen(true)
  }

  function handleEdit(empreendimento: Empreendimento) {
    setSelected(empreendimento)
    setFormOpen(true)
  }

  function handleDeleteClick(empreendimento: Empreendimento) {
    setSelected(empreendimento)
    setDeleteOpen(true)
  }

  async function handleSubmit(data: CreateEmpreendimentoDTO) {
    if (selected) {
      await api.update(selected.id, data)
      toast.success('Empreendimento atualizado com sucesso!')
    } else {
      await api.create(data)
      toast.success('Empreendimento cadastrado com sucesso!')
    }
    await refetch()
  }

  async function handleDelete(id: number) {
    await api.remove(id)
    toast.success('Empreendimento excluído com sucesso!')
    await refetch()
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />

      <header className="border-b bg-white">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Empreendedorismo SC
            </h1>
            <p className="text-sm text-muted-foreground">
              Gestão de empreendimentos de Santa Catarina
            </p>
          </div>
          <Button onClick={handleNew}>
            <Plus className="mr-2 h-4 w-4" />
            Novo Empreendimento
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Carregando...</p>
          </div>
        )}

        {error && (
          <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4">
            <p className="text-sm text-destructive">{error}</p>
            <Button variant="outline" size="sm" onClick={refetch} className="mt-2">
              Tentar novamente
            </Button>
          </div>
        )}

        {!loading && !error && (
          <div className="rounded-md border">
            <EmpreendimentoTable
              empreendimentos={empreendimentos}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          </div>
        )}
      </main>

      <EmpreendimentoForm
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleSubmit}
        empreendimento={selected}
      />

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        empreendimento={selected}
        onConfirm={handleDelete}
      />
    </div>
  )
}
