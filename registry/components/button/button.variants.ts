import { tv, type VariantProps } from 'tailwind-variants';

export const buttonVariants = tv({
	base: [
		'inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none',
		'transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:cursor-not-allowed disabled:opacity-[var(--ui-disabled-opacity)]',
		'[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4'
	],
	variants: {
		variant: {
			primary:
				'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 active:bg-primary/80',
			secondary:
				'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80 active:bg-secondary/70',
			outline:
				'border border-input bg-surface text-surface-foreground shadow-xs hover:bg-muted active:bg-muted/80',
			ghost: 'bg-transparent text-foreground hover:bg-muted active:bg-muted/80',
			destructive:
				'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 active:bg-destructive/80'
		},
		size: {
			sm: 'h-[var(--ui-control-sm)] px-3 text-sm',
			md: 'h-[var(--ui-control-md)] px-4 text-sm',
			lg: 'h-[var(--ui-control-lg)] px-5 text-base',
			icon: 'size-[var(--ui-control-md)] p-0'
		}
	},
	defaultVariants: {
		variant: 'primary',
		size: 'md'
	}
});

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
export type ButtonVariant = NonNullable<ButtonVariantProps['variant']>;
export type ButtonSize = NonNullable<ButtonVariantProps['size']>;
