import { useState, useEffect, useCallback } from 'react'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import type {
  Empreendimento,
  CreateEmpreendimentoDTO,
  Segmento,
  Status,
} from '@/types/empreendimento'
import { SEGMENTOS, SEGMENTO_LABELS, STATUS_OPTIONS } from '@/types/empreendimento'

interface EmpreendimentoFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: CreateEmpreendimentoDTO) => Promise<void>
  empreendimento?: Empreendimento | null
}

const emptyForm: CreateEmpreendimentoDTO = {
  nome: '',
  empreendedor: '',
  municipio: '',
  segmento: 'tecnologia',
  contato: '',
  status: 'ativo',
}

export function EmpreendimentoForm({
  open,
  onOpenChange,
  onSubmit,
  empreendimento,
}: EmpreendimentoFormProps) {
  const [form, setForm] = useState<CreateEmpreendimentoDTO>(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [municipios, setMunicipios] = useState<string[]>([])

  const fetchMunicipios = useCallback(async () => {
    try {
      const data = await api.listMunicipios()
      setMunicipios(data)
    } catch {
      setMunicipios([])
    }
  }, [])

  useEffect(() => {
    fetchMunicipios()
  }, [fetchMunicipios])

  const isEditing = !!empreendimento

  useEffect(() => {
    if (empreendimento) {
      setForm({
        nome: empreendimento.nome,
        empreendedor: empreendimento.empreendedor,
        municipio: empreendimento.municipio,
        segmento: empreendimento.segmento,
        contato: empreendimento.contato,
        status: empreendimento.status,
      })
    } else {
      setForm(emptyForm)
    }
    setErrors({})
  }, [empreendimento, open])

  function validate(): boolean {
    const newErrors: Record<string, string> = {}
    if (!form.nome.trim()) newErrors.nome = 'Nome é obrigatório'
    if (!form.empreendedor.trim()) newErrors.empreendedor = 'Empreendedor é obrigatório'
    if (!form.municipio.trim()) newErrors.municipio = 'Município é obrigatório'
    if (!form.contato.trim()) newErrors.contato = 'Contato é obrigatório'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      await onSubmit(form)
      onOpenChange(false)
    } catch {
      setErrors({ form: 'Erro ao salvar. Tente novamente.' })
    } finally {
      setSubmitting(false)
    }
  }

  function handleChange(field: keyof CreateEmpreendimentoDTO, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Editar Empreendimento' : 'Novo Empreendimento'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Atualize as informações do empreendimento.'
              : 'Preencha os dados para cadastrar um novo empreendimento.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome do Empreendimento</Label>
            <Input
              id="nome"
              value={form.nome}
              onChange={(e) => handleChange('nome', e.target.value)}
              placeholder="Ex: Tech Solutions SC"
            />
            {errors.nome && (
              <p className="text-sm text-destructive">{errors.nome}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="empreendedor">Empreendedor(a) Responsável</Label>
            <Input
              id="empreendedor"
              value={form.empreendedor}
              onChange={(e) => handleChange('empreendedor', e.target.value)}
              placeholder="Ex: Maria Silva"
            />
            {errors.empreendedor && (
              <p className="text-sm text-destructive">{errors.empreendedor}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="municipio">Município (SC)</Label>
            <Select
              value={form.municipio}
              onValueChange={(value) => handleChange('municipio', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o município" />
              </SelectTrigger>
              <SelectContent>
                {municipios.map((mun) => (
                  <SelectItem key={mun} value={mun}>
                    {mun}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.municipio && (
              <p className="text-sm text-destructive">{errors.municipio}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Segmento de Atuação</Label>
            <Select
              value={form.segmento}
              onValueChange={(value) => handleChange('segmento', value as Segmento)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o segmento" />
              </SelectTrigger>
              <SelectContent>
                {SEGMENTOS.map((seg) => (
                  <SelectItem key={seg} value={seg}>
                    {SEGMENTO_LABELS[seg]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contato">E-mail / Contato</Label>
            <Input
              id="contato"
              value={form.contato}
              onChange={(e) => handleChange('contato', e.target.value)}
              placeholder="Ex: contato@empresa.com.br"
            />
            {errors.contato && (
              <p className="text-sm text-destructive">{errors.contato}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={form.status}
              onValueChange={(value) => handleChange('status', value as Status)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s === 'ativo' ? 'Ativo' : 'Inativo'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {errors.form && (
            <p className="text-sm text-destructive">{errors.form}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Salvando...' : isEditing ? 'Salvar' : 'Cadastrar'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
