import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { Empreendimento } from '@/types/empreendimento'
import { SEGMENTO_LABELS, type Segmento } from '@/types/empreendimento'

interface EmpreendimentoTableProps {
  empreendimentos: Empreendimento[]
  onEdit: (empreendimento: Empreendimento) => void
  onDelete: (empreendimento: Empreendimento) => void
}

export function EmpreendimentoTable({
  empreendimentos,
  onEdit,
  onDelete,
}: EmpreendimentoTableProps) {
  if (empreendimentos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
        <p className="text-lg">Nenhum empreendimento cadastrado</p>
        <p className="text-sm">Clique em "Novo Empreendimento" para começar.</p>
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Empreendimento</TableHead>
          <TableHead>Empreendedor(a)</TableHead>
          <TableHead>Município</TableHead>
          <TableHead>Segmento</TableHead>
          <TableHead>Contato</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {empreendimentos.map((emp) => (
          <TableRow key={emp.id}>
            <TableCell className="font-medium">{emp.nome}</TableCell>
            <TableCell>{emp.empreendedor}</TableCell>
            <TableCell>{emp.municipio}</TableCell>
            <TableCell>{SEGMENTO_LABELS[emp.segmento as Segmento] ?? emp.segmento}</TableCell>
            <TableCell>{emp.contato}</TableCell>
            <TableCell>
              <Badge variant={emp.status === 'ativo' ? 'default' : 'secondary'}>
                {emp.status === 'ativo' ? 'Ativo' : 'Inativo'}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(emp)}
                  title="Editar"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(emp)}
                  title="Excluir"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
