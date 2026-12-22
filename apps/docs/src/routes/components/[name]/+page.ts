import { error } from '@sveltejs/kit';
import { demos } from '../../demos.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	if (!demos.has(params.name)) error(404, 'Unknown component');
	return { name: params.name };
};
