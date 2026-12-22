// Ships the registry inside the package, so installing needs no hosted server.
import { cpSync, rmSync } from 'node:fs';
import path from 'node:path';

const pkg = path.resolve(import.meta.dirname, '..');
const repo = path.resolve(pkg, '../..');

rmSync(path.join(pkg, 'registry'), { recursive: true, force: true });
cpSync(path.join(repo, 'registry'), path.join(pkg, 'registry'), { recursive: true });
for (const name of ['LICENSE', 'NOTICE', 'LICENSE-APACHE-ui-sdk']) {
	cpSync(path.join(repo, name), path.join(pkg, name));
}
