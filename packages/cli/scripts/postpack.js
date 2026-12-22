// Removes the copies made by prepack, so workspace runs read the real registry.
import { rmSync } from 'node:fs';
import path from 'node:path';

const pkg = path.resolve(import.meta.dirname, '..');
for (const name of ['registry', 'LICENSE', 'NOTICE', 'LICENSE-APACHE-ui-sdk']) {
	rmSync(path.join(pkg, name), { recursive: true, force: true });
}
