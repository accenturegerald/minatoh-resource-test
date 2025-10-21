import React from 'react';
import { Button } from './ui/button';
import { LayoutGrid, List, Kanban } from 'lucide-react';

export type Variant = 'variant1' | 'variant2' | 'variant3';

interface VariantSwitcherProps {
  currentVariant: Variant;
  onVariantChange: (variant: Variant) => void;
  variant1Label?: string;
  variant2Label?: string;
  variant3Label?: string;
  variant1Icon?: React.ReactNode;
  variant2Icon?: React.ReactNode;
  variant3Icon?: React.ReactNode;
}

export function VariantSwitcher({
  currentVariant,
  onVariantChange,
  variant1Label = 'Variant 1',
  variant2Label = 'Variant 2',
  variant3Label = 'Variant 3',
  variant1Icon = <LayoutGrid className="w-4 h-4" />,
  variant2Icon = <List className="w-4 h-4" />,
  variant3Icon = <Kanban className="w-4 h-4" />,
}: VariantSwitcherProps) {
  const variants = [
    { id: 'variant1' as Variant, label: variant1Label, icon: variant1Icon },
    { id: 'variant2' as Variant, label: variant2Label, icon: variant2Icon },
    { id: 'variant3' as Variant, label: variant3Label, icon: variant3Icon },
  ];

  return (
    <div className="glass rounded-xl p-1 inline-flex gap-1">
      {variants.map((variant) => (
        <Button
          key={variant.id}
          variant={currentVariant === variant.id ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onVariantChange(variant.id)}
          className={`transition-default ${
            currentVariant === variant.id
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          }`}
        >
          {variant.icon}
          <span className="ml-2">{variant.label}</span>
        </Button>
      ))}
    </div>
  );
}
