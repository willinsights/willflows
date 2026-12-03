import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import { editKindLabel, projectShortId } from '@/lib/export-project-fields';
import { searchTextMatches } from '@/lib/search-normalize';
import { pt } from 'date-fns/locale';
import { motion } from 'framer-motion';
import {
  Receipt, ChevronDown, ChevronRight, Check, Download, FileText, FileSpreadsheet,
  Search, Filter, Plus, Trash2, ArrowLeft, TrendingUp, TrendingDown, Wallet,
} from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion';

import { useFormatCurrency } from '@/hooks/useFormatCurrency';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { fetchAllRows } from '@/lib/fetch-all';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { useUnbilledPool } from '@/hooks/useUnbilledPool';
import { useClosings, type Closing, type ClosingItem } from '@/hooks/useClosings';
import { usePaymentsData } from '@/hooks/usePaymentsData';
import { useTeamPayments } from '@/hooks/usePayments';
import { useWorkspaceMembers } from '@/hooks/useWorkspaceMembers';
import { useClients } from '@/hooks/useClients';
import { useProjects } from '@/hooks/useProjects';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ProjectDetailsSheet } from '@/components/projects/ProjectDetailsSheet';
import type { ProjectTeamPayment } from '@/components/payments/FreelancerPaymentsControl';
import { getReconciliationTotals } from '@/lib/finance/closingReconciliation';

type Mode = 'freelancer' | 'studio';

const statusLabel = (s: string) =>
  ({ pago: 'Pago', pendente: 'Pendente', vencido: 'Vencido', cancelado: 'Cancelado' } as Record<string, string>)[s] || s;

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === 'pago'
      ? 'bg-success/15 text-success border-success/30'
      : status === 'vencido'
      ? 'bg-destructive/15 text-destructive border-destructive/30'
      : 'bg-warning/15 text-warning border-warning/30';
  return <Badge variant="outline" className={cls}>{statusLabel(status)}</Badge>;
}

/** ---------- Pool "Por faturar" ---------- */
function UnbilledPool({
  onCreated, mode,
}: { onCreated: () => void; mode: Mode }) {
  const { formatCurrency } = useFormatCurrency();
  const { rows, loading } = useUnbilledPool();
  const { members } = useWorkspaceMembers();
  const { clients } = useClients();
  const { projects, refresh: refreshProjects } = useProjects();
  const { createClosing } = useClosings();
  const { toast } = useToast();

  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [editorFilter, setEditorFilter] = useState<string>('all');
  const [clientFilter, setClientFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [includeExtras, setIncludeExtras] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const openProject = openProjectId ? projects.find((p) => p.id === openProjectId) ?? null : null;

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (clientFilter !== 'all' && r.clientId !== clientFilter) return false;
      if (editorFilter !== 'all' && !r.teamPayments.some((tp) => tp.userId === editorFilter))
        return false;
      if (query && !searchTextMatches(`${r.projectCode} ${r.projectName} ${r.clientName}`, query))
        return false;
      return true;
    });
  }, [rows, clientFilter, editorFilter, query]);

  const selectedRows = filtered.filter((r) => selected[r.projectId]);
  const totalRevenue = selectedRows.reduce((s, r) => s + r.agreedValue, 0);
  const totalTeam = selectedRows.reduce(
    (s, r) => s + r.teamPayments.reduce((a, t) => a + t.cost, 0),
    0,
  );
  const totalExtras = includeExtras ? selectedRows.reduce((s, r) => s + r.extras, 0) : 0;
  const netProfit = totalRevenue - totalTeam - totalExtras;

  const allChecked = filtered.length > 0 && filtered.every((r) => selected[r.projectId]);
  const toggleAll = () => {
    const next: Record<string, boolean> = { ...selected };
    if (allChecked) filtered.forEach((r) => (next[r.projectId] = false));
    else filtered.forEach((r) => (next[r.projectId] = true));
    setSelected(next);
  };

  const distinctClients = new Set(selectedRows.map((r) => r.clientId).filter(Boolean));
  const inferredClientId = distinctClients.size === 1 ? [...distinctClients][0] : null;

  const handleCreate = async () => {
    try {
      const items: Array<Omit<ClosingItem, 'id' | 'closing_id' | 'created_at'>> = [];
      for (const r of selectedRows) {
        items.push({ kind: 'revenue', project_id: r.projectId, team_payment_id: null, amount_snapshot: r.agreedValue });
        for (const tp of r.teamPayments) {
          items.push({ kind: 'team', project_id: r.projectId, team_payment_id: tp.id, amount_snapshot: tp.amount });
        }
        if (includeExtras && r.extras > 0) {
          items.push({ kind: 'extra', project_id: r.projectId, team_payment_id: null, amount_snapshot: r.extras });
        }
      }
      await createClosing.mutateAsync({
        label: label || `Fecho ${format(new Date(), 'dd/MM/yyyy', { locale: pt })}`,
        clientId: inferredClientId as string | null,
        items,
      });
      toast({ title: 'Fecho criado', description: `${selectedRows.length} projetos incluídos.` });
      setSelected({});
      setLabel('');
      setDialogOpen(false);
      onCreated();
    } catch (e) {
      toast({ title: 'Erro', description: String((e as Error).message), variant: 'destructive' });
    }
  };

  if (loading) return <Skeleton className="h-64 w-full rounded-xl" />;

  return (
    <Card className="glass-card">
      <CardContent className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Por faturar</h2>
            <p className="text-xs text-muted-foreground">
              Cards entregues que ainda não estão num fecho.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Label className="flex items-center gap-2 text-xs">
              <Switch checked={includeExtras} onCheckedChange={setIncludeExtras} />
              Incluir despesas extras
            </Label>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Procurar…" className="pl-8" />
          </div>
          <Select value={clientFilter} onValueChange={setClientFilter}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="Cliente" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os clientes</SelectItem>
              {clients.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
          {mode === 'studio' && (
            <Select value={editorFilter} onValueChange={setEditorFilter}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="Editor" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os editores</SelectItem>
                {members.map((m) => (
                  <SelectItem key={m.user_id} value={m.user_id}>{m.full_name || m.email}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Filter}
            title="Sem cards por faturar"
            description="Quando um card chegar à coluna final aparece aqui para incluir num fecho."
          />
        ) : (
          <div className="rounded-lg border overflow-hidden">
            <table className="w-full text-sm tabular-nums">
              <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="p-2 w-8"><Checkbox checked={allChecked} onCheckedChange={toggleAll} /></th>
                  <th className="p-2 text-left">Projeto</th>
                  <th className="p-2 text-left">Cliente</th>
                  {mode === 'studio' && <th className="p-2 text-left">Editores</th>}
                  <th className="p-2 text-right">Receita</th>
                  {mode === 'studio' && <th className="p-2 text-right">Custo editor</th>}
                  <th className="p-2 text-right">Extras</th>
                  <th className="p-2 text-left">Entregue</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr
                    key={r.projectId}
                    className="border-t hover:bg-muted/20 transition-colors cursor-pointer"
                    onClick={() => setOpenProjectId(r.projectId)}
                  >
                    <td className="p-2" onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={!!selected[r.projectId]}
                        onCheckedChange={(v) => setSelected((s) => ({ ...s, [r.projectId]: !!v }))}
                      />
                    </td>
                    <td className="p-2">
                      <div className="font-medium">{r.projectName}</div>
                      <div className="text-[11px] text-muted-foreground">{r.projectCode}</div>
                    </td>
                    <td className="p-2">{r.clientName}</td>
                    {mode === 'studio' && (
                      <td className="p-2 text-xs">
                        {r.teamPayments.length === 0
                          ? <span className="text-muted-foreground">—</span>
                          : r.teamPayments.map((tp) => tp.editorName).join(', ')}
                      </td>
                    )}
                    <td className="p-2 text-right font-medium">{formatCurrency(r.agreedValue)}</td>
                    {mode === 'studio' && (
                      <td className="p-2 text-right text-muted-foreground">
                        {formatCurrency(r.teamPayments.reduce((a, t) => a + t.cost, 0))}
                      </td>
                    )}
                    <td className={cn('p-2 text-right', includeExtras ? '' : 'text-muted-foreground/50 line-through')}>
                      {formatCurrency(r.extras)}
                    </td>
                    <td className="p-2 text-xs text-muted-foreground">
                      {r.deliveredAt ? format(new Date(r.deliveredAt), 'dd MMM', { locale: pt }) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedRows.length > 0 && (
          <motion.div
            initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="sticky bottom-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-background/95 backdrop-blur p-3 shadow-lg"
          >
            <div className="text-sm">
              <span className="font-semibold">{selectedRows.length}</span> selecionados ·{' '}
              <span className="text-muted-foreground">Receita </span>
              <span className="font-semibold">{formatCurrency(totalRevenue)}</span>
              {mode === 'studio' && (
                <>
                  {' · '}<span className="text-muted-foreground">Custos </span>
                  <span className="font-semibold">{formatCurrency(totalTeam + totalExtras)}</span>
                  {' · '}<span className="text-muted-foreground">Lucro </span>
                  <span className={cn('font-semibold', netProfit >= 0 ? 'text-success' : 'text-destructive')}>
                    {formatCurrency(netProfit)}
                  </span>
                </>
              )}
            </div>
            <Button onClick={() => setDialogOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" /> Criar fecho
            </Button>
          </motion.div>
        )}

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar fecho</DialogTitle>
              <DialogDescription>
                {selectedRows.length} projetos · {formatCurrency(totalRevenue)} de receita.
                {inferredClientId ? '' : ' Vários clientes — fecho ficará marcado como "misto".'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <Label>Nome do fecho</Label>
              <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Ex.: Fecho outubro" />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
              <Button onClick={handleCreate} disabled={createClosing.isPending}>
                {createClosing.isPending ? 'A criar…' : 'Criar fecho'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <ProjectDetailsSheet
          open={!!openProjectId}
          onOpenChange={(o) => !o && setOpenProjectId(null)}
          project={openProject as never}
          onUpdate={refreshProjects}
        />
      </CardContent>
    </Card>
  );
}

/** ---------- Closings list (redesigned card grid) ---------- */
function ClosingsList({
  closings, items, onOpen,
}: { closings: Closing[]; items: ClosingItem[]; onOpen: (id: string) => void }) {
  const { formatCurrency } = useFormatCurrency();
  const { clients } = useClients();

  if (closings.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title="Sem fechos"
        description="Cria o primeiro fecho selecionando cards na pool acima."
      />
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {closings.map((c, idx) => {
        const its = items.filter((i) => i.closing_id === c.id);
        const reconciled = c.reconciliation ? getReconciliationTotals(c.reconciliation) : null;
        const revenue = reconciled?.revenue ?? its.filter((i) => i.kind === 'revenue').reduce((s, i) => s + Number(i.amount_snapshot), 0);
        const costs = reconciled?.costs ?? its.filter((i) => i.kind !== 'revenue').reduce((s, i) => s + Number(i.amount_snapshot), 0);
        const profit = revenue - costs;
        const margin = revenue > 0 ? Math.round((profit / revenue) * 100) : 0;
        const nVideos = c.reconciliation?.projects.length ?? new Set(its.filter((i) => i.kind === 'revenue').map((i) => i.project_id)).size;
        const clientName = c.client_id ? clients.find((cl) => cl.id === c.client_id)?.name || '—' : 'Misto';
        const received = c.status === 'received';

        return (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: idx * 0.03 }}
          >
            <Card
              onClick={() => onOpen(c.id)}
              className={cn(
                'glass-card cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 border overflow-hidden',
                received ? 'border-success/25' : 'border-border',
              )}
            >
              {/* Accent bar */}
              <div className={cn('h-1', received ? 'bg-success/70' : 'bg-primary/50')} />

              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm truncate">{c.label || 'Sem nome'}</div>
                    <div className="text-[11px] text-muted-foreground truncate">
                      {format(new Date(c.created_at), "dd MMM ''yy", { locale: pt })} · {clientName}
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      'text-[10px] font-medium border shrink-0',
                      received
                        ? 'bg-success/10 text-success border-success/30'
                        : 'bg-warning/10 text-warning border-warning/30',
                    )}
                  >
                    {reconciled ? 'Reconciliação pessoal' : received ? 'Recebido' : 'Por receber'}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">Vídeos</div>
                    <div className="text-sm font-semibold tabular-nums mt-0.5">{nVideos}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">Receita</div>
                    <div className="text-sm font-semibold tabular-nums text-success mt-0.5">{formatCurrency(revenue)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">Lucro</div>
                    <div className={cn(
                      'text-sm font-semibold tabular-nums mt-0.5',
                      profit >= 0 ? 'text-primary' : 'text-destructive',
                    )}>
                      {formatCurrency(profit)}
                    </div>
                  </div>
                </div>

                {revenue > 0 && (
                  <div>
                    <div className="flex items-baseline justify-between text-[10px] mb-1">
                      <span className="text-muted-foreground uppercase tracking-wide">Margem</span>
                      <span className="tabular-nums font-medium">{margin}%</span>
                    </div>
                    <div className="h-1 rounded-full bg-muted overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all',
                          profit >= 0 ? 'bg-primary/70' : 'bg-destructive/70',
                        )}
                        style={{ width: `${Math.min(Math.max(margin, 0), 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}


/** ---------- Closing detail ---------- */
function ClosingDetail({
  closingId, onBack, mode,
}: { closingId: string; onBack: () => void; mode: Mode }) {
  const { formatCurrency, formatCurrencyRaw } = useFormatCurrency();
  const { closings, items, markReceived, deleteClosing } = useClosings();
  const { handleFreelancerStatusChange, handleCostStatusChange, allProjectCosts, projectRevenue } = usePaymentsData();
  const { teamPayments } = useTeamPayments();
  const { members } = useWorkspaceMembers();
  const { clients } = useClients();
  const { projects } = useProjects();
  const { toast } = useToast();
  const { currentWorkspace } = useWorkspace();
  const wsId = currentWorkspace?.id;
  const { data: costLines = [] } = useQuery({
    queryKey: ['finance', 'engine-cost-lines', wsId, 'closing-detail'] as const,
    enabled: !!wsId,
    staleTime: 60_000,
    queryFn: async () => {
      return await fetchAllRows(() =>
        supabase
          .from('project_cost_lines')
          .select('project_id, actual_amount, payment_status')
          .eq('workspace_id', wsId!)
          .neq('payment_status', 'cancelado')
          .order('id', { ascending: true })
      );
    },
  });

  const closing = closings.find((c) => c.id === closingId);
  const its = useMemo(() => items.filter((i) => i.closing_id === closingId), [items, closingId]);

  const revenueItems = its.filter((i) => i.kind === 'revenue');
  const teamItems = its.filter((i) => i.kind === 'team');
  const extraItems = its.filter((i) => i.kind === 'extra');

  const projectMap = new Map(projectRevenue.map((p) => [p.id, p]));
  const extraMap = new Map(allProjectCosts.map((c) => [c.id, c]));
  const typedTeam = teamPayments as ProjectTeamPayment[];
  const teamById = new Map(typedTeam.map((t) => [t.id, t]));
  const fullProjectMap = new Map(projects.map((p) => [p.id, p]));

  // Effective edit cost per project: max(sum of team snapshots, projects.custo_edicao).
  // Guarantees "monthly-fixed" editors (Savio = 0€) still count the theoretical cost
  // in the profit calculation instead of inflating it.
  const projectEffectiveCost = useMemo(() => {
    const map = new Map<string, { teamSum: number; theoretical: number; effective: number }>();
    const projectIds = new Set(teamItems.map((i) => i.project_id));
    for (const pid of projectIds) {
      const teamSum = teamItems
        .filter((i) => i.project_id === pid)
        .reduce((s, i) => s + Number(i.amount_snapshot), 0);
      const theoretical = Number(fullProjectMap.get(pid)?.custo_edicao || 0);
      map.set(pid, { teamSum, theoretical, effective: Math.max(teamSum, theoretical) });
    }
    return map;
  }, [teamItems, fullProjectMap]);

  const reconciliation = closing?.reconciliation;
  const reconciled = reconciliation ? getReconciliationTotals(reconciliation) : null;
  const revenue = reconciled?.revenue ?? revenueItems.reduce((s, i) => s + Number(i.amount_snapshot), 0);
  const teamCost = Array.from(projectEffectiveCost.values()).reduce((s, v) => s + v.effective, 0);
  const extraCost = extraItems.reduce((s, i) => s + Number(i.amount_snapshot), 0);
  const totalCosts = reconciled?.costs ?? teamCost + extraCost;
  const profit = reconciled?.profit ?? revenue - teamCost - extraCost;

  const nameOf = (userId: string | null) => {
    if (!userId) return 'Sem editor';
    const m = members.find((mm) => mm.user_id === userId);
    return m?.full_name || m?.email || 'Editor';
  };

  const editorGroups = useMemo(() => {
    const map = new Map<string, { name: string; rows: Array<{ id: string; projectId: string; project: string; amount: number; status: string; teamId: string }>; total: number; isFixedMonthly: boolean }>();
    for (const it of teamItems) {
      const proj = projectMap.get(it.project_id);
      const tp = it.team_payment_id ? teamById.get(it.team_payment_id) : undefined;
      const editorId = tp?.user_id || 'sem-editor';
      const cur = map.get(editorId) || { name: nameOf(tp?.user_id ?? null), rows: [], total: 0, isFixedMonthly: true };
      cur.rows.push({
        id: it.id,
        projectId: it.project_id,
        project: proj?.name || it.project_id.slice(0, 8),
        amount: Number(it.amount_snapshot),
        status: tp?.payment_status || 'pendente',
        teamId: it.team_payment_id || '',
      });
      cur.total += Number(it.amount_snapshot);
      if (Number(it.amount_snapshot) > 0) cur.isFixedMonthly = false;
      map.set(editorId, cur);
    }
    return map;
  }, [teamItems, projectMap, teamById, members]);




  if (!closing) {
    return (
      <div className="p-6">
        <Button variant="ghost" onClick={onBack} className="gap-2"><ArrowLeft className="h-4 w-4" /> Voltar</Button>
        <p className="mt-4 text-muted-foreground">Fecho não encontrado.</p>
      </div>
    );
  }

  const projectIds = revenueItems.map((i) => i.project_id);
  const clientName = closing.client_id ? clients.find((c) => c.id === closing.client_id)?.name || '—' : 'Misto';

  const handleMarkReceived = async () => {
    try {
      await markReceived.mutateAsync({ closingId: closing.id, projectIds });
      toast({ title: 'Fecho marcado como recebido' });
    } catch (e) {
      toast({ title: 'Erro', description: String((e as Error).message), variant: 'destructive' });
    }
  };

  const handleMarkTeamPaid = async (teamId: string) => {
    try { await handleFreelancerStatusChange(teamId, 'pago'); toast({ title: 'Marcado como pago' }); }
    catch (e) { toast({ title: 'Erro', description: String((e as Error).message), variant: 'destructive' }); }
  };

  // ---- Build unified flat list: one row per project ----
  const buildFlatExport = () => {
    const title = `Fecho — ${closing.label || 'Sem nome'}`;
    const filename = `fecho-${(closing.label || 'sem-nome').replace(/[^a-zA-Z0-9-_]/g, '_')}-${format(new Date(), 'yyyy-MM-dd')}`;
    if (reconciliation) {
      const headers = ['Código', 'ID', 'Projeto', 'Edição/Reedição', 'Data Entrega', 'Cliente', 'Receita', 'Edição', 'Captação', 'Lucro', 'Meu total', 'Minha parte pendente'];
      const rows: (string | number)[][] = reconciliation.projects.map((p) => [
        p.code, projectShortId(p.project_id), p.name, editKindLabel(projectMap.get(p.project_id)?.edit_kind), p.delivered_at ? format(new Date(p.delivered_at), 'dd/MM/yyyy') : '—', p.client,
        p.revenue, p.editing, p.capture, p.revenue - p.editing - p.capture - p.extras - p.detailed,
        p.revenue - p.editing, p.personal_pending,
      ]);
      const t = getReconciliationTotals(reconciliation);
      rows.push(['TOTAL', '', '', '', '', '', t.revenue, t.editing, t.capture, t.profit, t.revenue - t.editing, t.pending]);
      return { headers, rows, title, filename: `${filename}-reconciliado` };
    }
    // Colunas: custo do card (cost_amount ?? payment_amount, via projects.custo_*).
    // Meu total = Receita − Edição; Lucro = Receita − (Edição + Captação + Extras + custos detalhados).
    const headers = [
      'Código', 'ID', 'Projeto', 'Edição/Reedição', 'Data Entrega', 'Cliente', 'Colaborador',
      'Receita', 'Edição', 'Captação', 'Lucro', 'Meu total',
    ];

    const fmtDate = (v?: string | null) =>
      v ? format(new Date(v), 'dd/MM/yyyy', { locale: pt }) : '—';

    const projectIdSet = new Set<string>([
      ...revenueItems.map((i) => i.project_id),
      ...teamItems.map((i) => i.project_id),
      ...extraItems.map((i) => i.project_id),
    ]);

    const rows: (string | number)[][] = [];
    const tot = { rev: 0, ed: 0, cap: 0, profit: 0, mine: 0 };

    Array.from(projectIdSet).forEach((pid) => {
      const p = projectMap.get(pid);
      const full = fullProjectMap.get(pid);
      const rev = revenueItems
        .filter((i) => i.project_id === pid)
        .reduce((s, i) => s + Number(i.amount_snapshot), 0);
      const teamRows = teamItems.filter((i) => i.project_id === pid);
      const ed = Number(full?.custo_edicao || 0);
      const cap = Number(full?.custo_captacao || 0);
      const extraSum = extraItems
        .filter((i) => i.project_id === pid)
        .reduce((s, i) => s + Number(i.amount_snapshot), 0);
      const linesSum = (costLines as Array<{ project_id: string; actual_amount: number | null }>)
        .filter((cl) => cl.project_id === pid)
        .reduce((s, cl) => s + Number(cl.actual_amount || 0), 0);

      const editorNames = teamRows
        .map((i) => {
          const tp = i.team_payment_id ? teamById.get(i.team_payment_id) : undefined;
          return nameOf(tp?.user_id ?? null);
        })
        .filter((n, idx, arr) => arr.indexOf(n) === idx)
        .join(', ') || '—';

      const rowProfit = rev - (ed + cap + extraSum + linesSum);
      const mine = rev - ed;
      tot.rev += rev; tot.ed += ed; tot.cap += cap; tot.profit += rowProfit; tot.mine += mine;

      rows.push([
        p?.project_code || (p?.id || pid).slice(0, 8).toUpperCase(),
        projectShortId(pid),
        p?.name || pid.slice(0, 8),
        editKindLabel(p?.edit_kind),
        fmtDate(p?.delivered_at ?? null),
        clientName,
        editorNames,
        formatCurrencyRaw(rev),
        formatCurrencyRaw(ed),
        formatCurrencyRaw(cap),
        formatCurrencyRaw(rowProfit),
        formatCurrencyRaw(mine),
      ]);
    });

    rows.push([
      'TOTAL', '', '', '', '', '', '',
      formatCurrencyRaw(tot.rev),
      formatCurrencyRaw(tot.ed),
      formatCurrencyRaw(tot.cap),
      formatCurrencyRaw(tot.profit),
      formatCurrencyRaw(tot.mine),
    ]);

    return { headers, rows, title, filename };
  };

  const handleExportExcel = async () => {
    const { exportToExcel } = await import('@/lib/excel-export');
    const { headers, rows, title, filename } = buildFlatExport();
    await exportToExcel({
      title,
      subtitle: reconciled ? `WillFlow · Sua parte recebida: ${formatCurrencyRaw(reconciled.received)} · Sua parte pendente: ${formatCurrencyRaw(reconciled.pending)}` : 'WillFlow',
      clientName,
      periodLabel: format(new Date(closing.created_at), "d 'de' MMMM 'de' yyyy", { locale: pt }),
      headers,
      // A linha TOTAL é calculada automaticamente pelo Excel
      data: rows.slice(0, -1).map((r) => r.map((c) => String(c))),
      filename,
    });
    toast({ title: 'Excel exportado', description: `${rows.length - 1} registos.` });
  };

  const handleExportPdf = async () => {
    const { generatePdfHtml, printPdf } = await import('@/lib/pdf-export');
    const { headers, rows, title } = buildFlatExport();

    const statsBar = [
      { label: 'Receita', value: formatCurrencyRaw(revenue), className: 'success' as const },
      { label: 'Custos', value: formatCurrencyRaw(totalCosts), className: 'destructive' as const },
      { label: 'Lucro', value: formatCurrencyRaw(profit), className: profit >= 0 ? 'success' as const : 'destructive' as const },
      ...(reconciled ? [
        { label: 'Sua parte recebida', value: formatCurrencyRaw(reconciled.received), className: 'success' as const },
        { label: 'Sua parte pendente', value: formatCurrencyRaw(reconciled.pending), className: 'destructive' as const },
      ] : []),
    ];

    const html = generatePdfHtml({
      title,
      workspaceName: 'WillFlow',
      statsBar,
      headers,
      data: rows.map((r) => ({
        cells: r.map((c, idx) => (idx === headers.length - 1 ? { value: String(c), className: 'positive' } : String(c))),
      })),
      totalLabel: `Total: ${rows.length - 1} projetos`,
    });

    printPdf(html);
    toast({ title: 'PDF gerado', description: 'Janela de impressão aberta.' });
  };



  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Button variant="ghost" onClick={onBack} className="gap-2"><ArrowLeft className="h-4 w-4" /> Voltar</Button>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" /> Exportar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleExportExcel} className="gap-2">
                <FileSpreadsheet className="h-4 w-4" /> Excel (.xlsx)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleExportPdf} className="gap-2">
                <FileText className="h-4 w-4" /> PDF
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {closing.status !== 'received' && (
            <Button size="sm" onClick={handleMarkReceived} disabled={markReceived.isPending} className="gap-2">
              <Check className="h-4 w-4" /> Marcar recebido
            </Button>
          )}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Apagar fecho?</AlertDialogTitle>
              <AlertDialogDescription>Os projetos voltam para a pool. Esta ação não afeta pagamentos já marcados como pagos.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => { deleteClosing.mutate(closing.id); onBack(); }}>Apagar</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold">{closing.label || 'Fecho'}</h2>
        <p className="text-sm text-muted-foreground">
          {clientName} · {format(new Date(closing.created_at), "dd 'de' MMMM 'de' yyyy", { locale: pt })}
        </p>
      </div>

      <div className={cn('grid gap-3', mode === 'freelancer' ? 'sm:grid-cols-2' : 'sm:grid-cols-3')}>
        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground uppercase">Receita</span><TrendingUp className="h-4 w-4 text-success" /></div>
          <div className="text-2xl font-bold text-success">{formatCurrency(revenue)}</div>
        </CardContent></Card>
        <Card><CardContent className="p-4">
          <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground uppercase">Custos</span><TrendingDown className="h-4 w-4 text-destructive" /></div>
          <div className="text-2xl font-bold text-destructive">{formatCurrency(totalCosts)}</div>
          {mode === 'studio' && <div className="text-xs text-muted-foreground">Editores {formatCurrency(reconciled?.editing ?? teamCost)} · {reconciled ? `Captação ${formatCurrency(reconciled.capture)}` : `Extras ${formatCurrency(extraCost)}`}</div>}
        </CardContent></Card>
        {mode === 'studio' && (
          <Card><CardContent className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs text-muted-foreground uppercase">{reconciled ? 'Lucro dos projetos' : 'O meu lucro'}</span><Wallet className="h-4 w-4" /></div>
            <div className={cn('text-2xl font-bold', profit >= 0 ? 'text-primary' : 'text-destructive')}>{formatCurrency(profit)}</div>
            {!reconciled && <Badge variant="outline" className="mt-1 text-[10px]">{closing.status === 'received' ? 'Recebido' : 'Por receber'}</Badge>}
          </CardContent></Card>
        )}
      </div>

      {reconciliation && reconciled && (
        <section className="space-y-4 border-y py-4">
          <h3 className="font-semibold">Reconciliação da sua parte</h3>
          <dl className="grid gap-4 sm:grid-cols-3">
            <div><dt className="text-sm text-muted-foreground">Custos de equipa no fecho</dt><dd className="text-xl font-bold">{formatCurrency(teamItems.reduce((sum, i) => sum + Number(i.amount_snapshot), 0))}</dd></div>
            <div><dt className="text-sm text-muted-foreground">Sua parte recebida</dt><dd className="text-xl font-bold text-success">{formatCurrency(reconciled.received)}</dd></div>
            <div><dt className="text-sm text-muted-foreground">Sua parte ainda a receber</dt><dd className="text-xl font-bold text-warning">{formatCurrency(reconciled.pending)}</dd></div>
          </dl>
          <p className="text-sm text-muted-foreground">A reconciliação pessoal pode incluir recebimentos de outros projetos. O lucro do fecho e o saldo pessoal são apresentados separadamente.</p>
          <div className="overflow-x-auto border rounded-lg">
            <table className="w-full text-sm tabular-nums">
              <thead className="bg-muted/40"><tr><th className="p-2 text-left">Card</th><th className="p-2 text-right">Receita</th><th className="p-2 text-right">Lucro</th><th className="p-2 text-right">Sua parte pendente</th></tr></thead>
              <tbody>{reconciliation.projects.map((p) => <tr key={p.project_id} className="border-t"><td className="p-2"><div>{p.name}</div><div className="text-xs text-muted-foreground">{p.code}</div></td><td className="p-2 text-right">{formatCurrency(p.revenue)}</td><td className="p-2 text-right">{formatCurrency(p.revenue - p.editing - p.capture - p.extras - p.detailed)}</td><td className="p-2 text-right">{formatCurrency(p.personal_pending)}</td></tr>)}</tbody>
            </table>
          </div>
          <details><summary className="cursor-pointer text-sm font-medium">Detalhe dos recebimentos</summary><div className="mt-2 overflow-x-auto"><table className="w-full text-sm tabular-nums"><thead><tr><th className="p-2 text-left">Projeto</th><th className="p-2 text-right">Gravação recebida</th><th className="p-2 text-right">Gestão/edição recebida</th></tr></thead><tbody>{reconciliation.personal_receipts.map((r) => <tr key={r.project_id} className="border-t"><td className="p-2">{r.name}</td><td className="p-2 text-right">{formatCurrency(r.capture)}</td><td className="p-2 text-right">{formatCurrency(r.management)}</td></tr>)}</tbody></table></div></details>
        </section>
      )}

      {/* Editor accordion (studio) */}
      {mode === 'studio' && teamItems.length > 0 && (
        <Card><CardContent className="p-4">
          <h3 className="text-sm font-semibold mb-3">Acertos por editor</h3>
          <Accordion type="single" collapsible>
            {Array.from(editorGroups.entries()).map(([editorId, grp]) => (
              <AccordionItem key={editorId} value={editorId}>
                <AccordionTrigger>
                  <span className="flex justify-between w-full pr-4 items-center gap-2">
                    <span className="flex items-center gap-2">
                      {grp.name}
                      {grp.isFixedMonthly && (
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 border-primary/30 text-primary">
                          mensal fixo
                        </Badge>
                      )}
                    </span>
                    <span className={cn('tabular-nums', grp.isFixedMonthly && 'text-muted-foreground')}>{formatCurrency(grp.total)}</span>
                  </span>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="space-y-1">
                    {grp.rows.map((r) => (
                      <div key={r.id} className="flex items-center justify-between text-sm py-1 border-b last:border-0">
                        <span>{r.project}</span>
                        <span className="flex items-center gap-2">
                          <span className="tabular-nums">{formatCurrency(r.amount)}</span>
                          {r.teamId && (
                            <Button size="sm" variant="outline" onClick={() => handleMarkTeamPaid(r.teamId)}>
                              Marcar pago
                            </Button>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent></Card>
      )}

      {/* Extras */}
      {extraItems.length > 0 && (
        <Card><CardContent className="p-4">
          <h3 className="text-sm font-semibold mb-3">Despesas incluídas</h3>
          <div className="space-y-1 text-sm">
            {extraItems.map((it) => {
              const c = extraMap.get(it.project_id);
              return (
                <div key={it.id} className="flex items-center justify-between py-1 border-b last:border-0">
                  <span>{c?.name || it.project_id}</span>
                  <span className="flex items-center gap-2">
                    <span className="tabular-nums">{formatCurrency(Number(it.amount_snapshot))}</span>
                    <StatusBadge status={c?.custos_extras_payment_status || 'pendente'} />
                    {c?.custos_extras_payment_status !== 'pago' && (
                      <Button size="sm" variant="outline" onClick={() => handleCostStatusChange(it.project_id, 'pago')}>
                        Marcar pago
                      </Button>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent></Card>
      )}
    </div>
  );
}

/** ---------- Global profit view ---------- */
function GlobalProfitView({ closings, items }: { closings: Closing[]; items: ClosingItem[] }) {
  const { formatCurrency } = useFormatCurrency();
  const { projects } = useProjects();
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'received'>('all');

  const projectEditCost = useMemo(
    () => new Map(projects.map((p) => [p.id, Number(p.custo_edicao || 0)])),
    [projects],
  );

  const rows = closings
    .filter((c) => statusFilter === 'all' || c.status === (statusFilter === 'received' ? 'received' : 'open'))
    .map((c) => {
      const its = items.filter((i) => i.closing_id === c.id);
      const revenue = its.filter((i) => i.kind === 'revenue').reduce((s, i) => s + Number(i.amount_snapshot), 0);
      const extras = its.filter((i) => i.kind === 'extra').reduce((s, i) => s + Number(i.amount_snapshot), 0);
      // Per-project effective edit cost = max(sum of team snapshots, projects.custo_edicao).
      const teamProjectIds = new Set(its.filter((i) => i.kind === 'team').map((i) => i.project_id));
      let editCost = 0;
      for (const pid of teamProjectIds) {
        const teamSum = its
          .filter((i) => i.kind === 'team' && i.project_id === pid)
          .reduce((s, i) => s + Number(i.amount_snapshot), 0);
        editCost += Math.max(teamSum, projectEditCost.get(pid) || 0);
      }
      const reconciled = c.reconciliation ? getReconciliationTotals(c.reconciliation) : null;
      const costs = reconciled?.costs ?? editCost + extras;
      return { c, revenue: reconciled?.revenue ?? revenue, costs, profit: reconciled?.profit ?? revenue - costs };
    });


  const totals = rows.reduce((acc, r) => ({
    revenue: acc.revenue + r.revenue, costs: acc.costs + r.costs, profit: acc.profit + r.profit,
  }), { revenue: 0, costs: 0, profit: 0 });

  return (
    <Card className="glass-card">
      <CardContent className="p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">Lucro global</h3>
          <Select value={statusFilter} onValueChange={(v: 'all' | 'open' | 'received') => setStatusFilter(v)}>
            <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="open">Por receber</SelectItem>
              <SelectItem value="received">Recebidos</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div><div className="text-xs text-muted-foreground uppercase">Receita</div><div className="font-bold text-success">{formatCurrency(totals.revenue)}</div></div>
          <div><div className="text-xs text-muted-foreground uppercase">Custos</div><div className="font-bold text-destructive">{formatCurrency(totals.costs)}</div></div>
          <div><div className="text-xs text-muted-foreground uppercase">Lucro</div><div className="font-bold">{formatCurrency(totals.profit)}</div></div>
        </div>
        {rows.length > 0 && (
          <div className="rounded-lg border overflow-hidden">
            <table className="w-full text-sm tabular-nums">
              <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr><th className="p-2 text-left">Fecho</th><th className="p-2 text-right">Receita</th><th className="p-2 text-right">Custos</th><th className="p-2 text-right">Lucro</th><th className="p-2">Estado</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.c.id} className="border-t">
                    <td className="p-2">{r.c.label} <span className="text-xs text-muted-foreground">· {format(new Date(r.c.created_at), 'dd/MM/yy')}</span></td>
                    <td className="p-2 text-right">{formatCurrency(r.revenue)}</td>
                    <td className="p-2 text-right">{formatCurrency(r.costs)}</td>
                    <td className="p-2 text-right font-medium">{formatCurrency(r.profit)}</td>
                    <td className="p-2 text-center"><StatusBadge status={r.c.status === 'received' ? 'pago' : 'pendente'} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/** ---------- Main hub ---------- */
export default function FinanceiroHub() {
  const { closings, items, loading } = useClosings();
  const { members } = useWorkspaceMembers();
  const { formatCurrency } = useFormatCurrency();
  const { rows: unbilled } = useUnbilledPool();
  const [openClosingId, setOpenClosingId] = useState<string | null>(null);
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [statusTab, setStatusTab] = useState<'all' | 'open' | 'received'>('all');
  const [poolOpen, setPoolOpen] = useState<boolean>(true);
  const [detailOpen, setDetailOpen] = useState(false);

  const mode: Mode = members.length <= 1 ? 'freelancer' : 'studio';

  // Available months from closings
  const months = useMemo(() => {
    const set = new Set(closings.map((c) => c.created_at.slice(0, 7)));
    return Array.from(set).sort().reverse();
  }, [closings]);

  // Hub KPIs computed from closings + pool
  const hubKpis = useMemo(() => {
    let openTotal = 0;
    let receivedTotal = 0;
    let openCount = 0;
    let receivedCount = 0;
    closings.forEach((c) => {
      const rev = items
        .filter((i) => i.closing_id === c.id && i.kind === 'revenue')
        .reduce((s, i) => s + Number(i.amount_snapshot), 0);
      if (c.status === 'received') {
        receivedTotal += rev;
        receivedCount += 1;
      } else {
        openTotal += rev;
        openCount += 1;
      }
    });
    const poolTotal = unbilled.reduce((s, r) => s + r.agreedValue, 0);
    return { openTotal, receivedTotal, openCount, receivedCount, poolTotal, poolCount: unbilled.length };
  }, [closings, items, unbilled]);

  // Closings filtered by month + status tab
  const visibleClosings = useMemo(() => {
    return closings.filter((c) => {
      if (monthFilter !== 'all' && !c.created_at.startsWith(monthFilter)) return false;
      if (statusTab === 'open' && c.status === 'received') return false;
      if (statusTab === 'received' && c.status !== 'received') return false;
      return true;
    });
  }, [closings, monthFilter, statusTab]);

  const tabCounts = useMemo(() => {
    const inMonth = monthFilter === 'all' ? closings : closings.filter((c) => c.created_at.startsWith(monthFilter));
    return {
      all: inMonth.length,
      open: inMonth.filter((c) => c.status !== 'received').length,
      received: inMonth.filter((c) => c.status === 'received').length,
    };
  }, [closings, monthFilter]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3"><Skeleton className="h-24" /><Skeleton className="h-24" /><Skeleton className="h-24" /></div>
        <Skeleton className="h-40" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (openClosingId) {
    return <ClosingDetail closingId={openClosingId} onBack={() => setOpenClosingId(null)} mode={mode} />;
  }

  return (
    <div className="space-y-5">
      {/* KPI strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <KpiTile
          label="Por receber"
          value={formatCurrency(hubKpis.openTotal)}
          hint={`${hubKpis.openCount} fecho${hubKpis.openCount !== 1 ? 's' : ''}`}
          tone="warning"
        />
        <KpiTile
          label="Recebido"
          value={formatCurrency(hubKpis.receivedTotal)}
          hint={`${hubKpis.receivedCount} fecho${hubKpis.receivedCount !== 1 ? 's' : ''}`}
          tone="success"
        />
        <KpiTile
          label="Por faturar"
          value={formatCurrency(hubKpis.poolTotal)}
          hint={`${hubKpis.poolCount} projeto${hubKpis.poolCount !== 1 ? 's' : ''} na pool`}
          tone="primary"
          onClick={() => setPoolOpen(true)}
        />
      </div>

      {/* Collapsible pool */}
      <Collapsible open={poolOpen} onOpenChange={setPoolOpen}>
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="w-full flex items-center justify-between rounded-lg border bg-muted/30 hover:bg-muted/50 px-4 py-2.5 transition-colors"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <Wallet className="h-4 w-4 text-primary" />
              Pool "Por faturar"
              {hubKpis.poolCount > 0 && (
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-[10px]">
                  {hubKpis.poolCount}
                </Badge>
              )}
            </span>
            {poolOpen ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-3">
          <UnbilledPool onCreated={() => { /* refresh handled by cache */ }} mode={mode} />
        </CollapsibleContent>
      </Collapsible>

      {/* Fechos header + tabs + month */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Fechos criados</h2>
          <Select value={monthFilter} onValueChange={setMonthFilter}>
            <SelectTrigger className="w-[180px] h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os meses</SelectItem>
              {months.map((m) => (
                <SelectItem key={m} value={m}>{format(new Date(m + '-01'), 'MMMM yyyy', { locale: pt })}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg bg-muted/50 p-1">
          {[
            { id: 'all',      label: 'Todos',      count: tabCounts.all },
            { id: 'open',     label: 'Por receber', count: tabCounts.open },
            { id: 'received', label: 'Recebidos',  count: tabCounts.received },
          ].map((t) => {
            const active = statusTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setStatusTab(t.id as typeof statusTab)}
                className={cn(
                  'px-3 py-1 text-xs font-medium rounded-md transition-all inline-flex items-center gap-1.5',
                  active
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {t.label}
                <span className={cn(
                  'text-[10px] tabular-nums rounded-full px-1.5 py-px',
                  active ? 'bg-muted' : 'bg-background/60',
                )}>
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        <ClosingsList closings={visibleClosings} items={items} onOpen={setOpenClosingId} />
      </div>

      <GlobalProfitView closings={closings} items={items} />

    </div>
  );
}

// -----------------------------------------------------------------------------

function KpiTile({
  label, value, hint, tone, onClick,
}: {
  label: string;
  value: string;
  hint: string;
  tone: 'success' | 'warning' | 'primary';
  onClick?: () => void;
}) {
  const toneMap = {
    success: { text: 'text-success',  border: 'border-success/25',  bg: 'from-success/[0.06]' },
    warning: { text: 'text-warning',  border: 'border-warning/25',  bg: 'from-warning/[0.06]' },
    primary: { text: 'text-primary',  border: 'border-primary/25',  bg: 'from-primary/[0.06]' },
  }[tone];
  return (
    <Card
      onClick={onClick}
      className={cn(
        'glass-card overflow-hidden bg-gradient-to-br to-transparent',
        toneMap.border,
        toneMap.bg,
        onClick && 'cursor-pointer hover:shadow-md transition-shadow',
      )}
    >
      <CardContent className="p-4">
        <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium">{label}</p>
        <div className={cn('mt-1 text-2xl font-bold tabular-nums leading-tight', toneMap.text)}>{value}</div>
        <p className="text-[11px] text-muted-foreground mt-1">{hint}</p>
      </CardContent>
    </Card>
  );
}

