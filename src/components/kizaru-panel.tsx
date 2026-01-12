'use client';

import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Crosshair,
  Waves,
  SlidersHorizontal,
  Hand,
  Zap,
} from 'lucide-react';

import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';

const features: { id: string; name: string; Icon: LucideIcon }[] = [
  { id: 'head-precision', name: 'Head Precision', Icon: Crosshair },
  { id: 'remove-tremor', name: 'Remover Tremedeira', Icon: Waves },
  {
    id: 'head-limit-control',
    name: 'Controle de Head Limit',
    Icon: SlidersHorizontal,
  },
  { id: 'repair-touch', name: 'Reparar Touch', Icon: Hand },
  { id: 'boost-performance', name: 'Boost Performance', Icon: Zap },
];

function FeatureToggle({
  feature,
}: {
  feature: { id:string; name: string; Icon: LucideIcon };
}) {
  const [isActive, setIsActive] = useState(false);
  const { toast } = useToast();

  const handleToggle = (checked: boolean) => {
    setIsActive(checked);
    if (checked) {
      toast({
        title: 'Função ativada com sucesso',
        className: 'bg-card border-primary/50 text-foreground',
      });
    }
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-lg border p-4 transition-all duration-300',
        isActive
          ? 'border-primary/30 bg-primary/10 shadow-inner shadow-primary/5'
          : 'border-border/50 bg-card'
      )}
    >
      <div className="flex items-center gap-4">
        <feature.Icon
          className={cn(
            'h-6 w-6 shrink-0 transition-colors',
            isActive ? 'text-primary' : 'text-muted-foreground'
          )}
        />
        <span className="font-medium text-foreground">{feature.name}</span>
      </div>
      <div className="flex items-center gap-4">
        <span
          className={cn(
            'hidden text-xs font-bold uppercase tracking-wider transition-all duration-300 sm:inline-block',
            isActive
              ? 'text-primary opacity-100'
              : 'text-muted-foreground opacity-0'
          )}
        >
          Ativado
        </span>
        <Switch
          checked={isActive}
          onCheckedChange={handleToggle}
          aria-label={`Ativar ${feature.name}`}
        />
      </div>
    </div>
  );
}

export function KizaruPanel() {
  return (
    <Card className="mt-8 w-full border-0 bg-transparent shadow-none">
      <CardContent className="p-0">
        <div className="space-y-3">
          {features.map((feature) => (
            <FeatureToggle key={feature.id} feature={feature} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
