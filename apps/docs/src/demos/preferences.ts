import { createPreference } from '@ui-sdk/core';

export const view = createPreference({
	values: ['list', 'grid'],
	defaultValue: 'list',
	attribute: 'data-view'
});
