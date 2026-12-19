import { describe, expect, expectTypeOf, it } from 'vitest';
import { badgeVariants, type BadgeVariant } from '#registry/components/badge/badge.variants.ts';
import {
	buttonVariants,
	type ButtonSize,
	type ButtonVariant
} from '#registry/components/button/button.variants.ts';
import {
	separatorVariants,
	type SeparatorOrientation
} from '#registry/components/separator/separator.variants.ts';
import {
	spinnerVariants,
	type SpinnerSize
} from '#registry/components/spinner/spinner.variants.ts';

describe('button variants', () => {
	it('uses default variants and full class names', () => {
		const classes = buttonVariants();

		expect(classes).toContain('bg-primary');
		expect(classes).toContain('text-primary-foreground');
		expect(classes).toContain('h-[var(--ui-control-md)]');
		expect(classes).toContain('px-4');
	});

	it('applies every visual variant with semantic token classes', () => {
		expect(buttonVariants({ variant: 'primary' })).toContain('bg-primary');
		expect(buttonVariants({ variant: 'secondary' })).toContain('bg-secondary');
		expect(buttonVariants({ variant: 'outline' })).toContain('border-input');
		expect(buttonVariants({ variant: 'ghost' })).toContain('bg-transparent');
		expect(buttonVariants({ variant: 'destructive' })).toContain('bg-destructive');
	});

	it('applies every size with control height tokens', () => {
		expect(buttonVariants({ size: 'sm' })).toContain('h-[var(--ui-control-sm)]');
		expect(buttonVariants({ size: 'md' })).toContain('h-[var(--ui-control-md)]');
		expect(buttonVariants({ size: 'lg' })).toContain('h-[var(--ui-control-lg)]');
		const icon = buttonVariants({ size: 'icon' });
		expect(icon).toContain('size-[var(--ui-control-md)]');
		expect(icon).toContain('p-0');
	});

	it('merges consumer classes and lets them win conflicts', () => {
		const classes = buttonVariants({
			variant: 'primary',
			size: 'sm',
			class: 'h-12 px-8 bg-amber-500'
		});

		expect(classes).toContain('h-12');
		expect(classes).not.toContain('h-[var(--ui-control-sm)]');
		expect(classes).toContain('px-8');
		expect(classes).not.toContain('px-3');
		const classList = classes.split(' ');
		expect(classList).toContain('bg-amber-500');
		expect(classList).not.toContain('bg-primary');
		expect(classList).toContain('hover:bg-primary/90');
	});

	it('infers variant and size types', () => {
		expect(buttonVariants({ variant: 'ghost' })).toContain('bg-transparent');
		expectTypeOf<ButtonVariant>().toEqualTypeOf<
			'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
		>();
		expectTypeOf<ButtonSize>().toEqualTypeOf<'sm' | 'md' | 'lg' | 'icon'>();
	});
});

describe('badge variants', () => {
	it('defaults to secondary and supports all variants', () => {
		expect(badgeVariants()).toContain('bg-secondary');
		expect(badgeVariants({ variant: 'primary' })).toContain('bg-primary');
		expect(badgeVariants({ variant: 'secondary' })).toContain('bg-secondary');
		expect(badgeVariants({ variant: 'outline' })).toContain('border-border');
		expect(badgeVariants({ variant: 'destructive' })).toContain('bg-destructive');
	});

	it('merges consumer classes', () => {
		const classes = badgeVariants({ variant: 'primary', class: 'bg-accent' });

		const classList = classes.split(' ');
		expect(classList).toContain('bg-accent');
		expect(classList).not.toContain('bg-primary');
	});

	it('infers the badge variant type', () => {
		expect(badgeVariants({ variant: 'outline' })).toContain('border-border');
		expectTypeOf<BadgeVariant>().toEqualTypeOf<
			'primary' | 'secondary' | 'outline' | 'destructive'
		>();
	});
});

describe('spinner variants', () => {
	it('defaults to md and supports every size', () => {
		expect(spinnerVariants()).toContain('size-5');
		expect(spinnerVariants({ size: 'sm' })).toContain('size-4');
		expect(spinnerVariants({ size: 'md' })).toContain('size-5');
		expect(spinnerVariants({ size: 'lg' })).toContain('size-8');
	});

	it('merges consumer classes', () => {
		const classes = spinnerVariants({ size: 'sm', class: 'text-primary' });

		expect(classes).toContain('text-primary');
	});

	it('infers the size type', () => {
		expect(spinnerVariants({ size: 'lg' })).toContain('size-8');
		expectTypeOf<SpinnerSize>().toEqualTypeOf<'sm' | 'md' | 'lg'>();
	});
});

describe('separator variants', () => {
	it('defaults to horizontal and supports vertical', () => {
		expect(separatorVariants()).toContain('h-px');
		expect(separatorVariants({ orientation: 'horizontal' })).toContain('w-full');
		expect(separatorVariants({ orientation: 'vertical' })).toContain('w-px');
		expect(separatorVariants({ orientation: 'vertical' })).toContain('self-stretch');
	});

	it('merges consumer classes', () => {
		const classes = separatorVariants({ orientation: 'horizontal', class: 'bg-primary' });

		const classList = classes.split(' ');
		expect(classList).toContain('bg-primary');
		expect(classList).not.toContain('bg-border');
	});

	it('infers the orientation type', () => {
		expect(separatorVariants({ orientation: 'vertical' })).toContain('w-px');
		expectTypeOf<SeparatorOrientation>().toEqualTypeOf<'horizontal' | 'vertical'>();
	});
});
