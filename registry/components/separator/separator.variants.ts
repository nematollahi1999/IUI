import { tv, type VariantProps } from 'tailwind-variants';

export const separatorVariants = tv({
	base: 'shrink-0 bg-border',
	variants: {
		orientation: {
			horizontal: 'h-px w-full',
			vertical: 'w-px self-stretch'
		}
	},
	defaultVariants: {
		orientation: 'horizontal'
	}
});

export type SeparatorVariantProps = VariantProps<typeof separatorVariants>;
export type SeparatorOrientation = NonNullable<SeparatorVariantProps['orientation']>;
