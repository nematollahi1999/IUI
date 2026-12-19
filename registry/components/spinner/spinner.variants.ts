import { tv, type VariantProps } from 'tailwind-variants';

export const spinnerVariants = tv({
	base: 'inline-flex shrink-0 items-center justify-center text-current',
	variants: {
		size: {
			sm: 'size-4',
			md: 'size-5',
			lg: 'size-8'
		}
	},
	defaultVariants: {
		size: 'md'
	}
});

export type SpinnerVariantProps = VariantProps<typeof spinnerVariants>;
export type SpinnerSize = NonNullable<SpinnerVariantProps['size']>;
