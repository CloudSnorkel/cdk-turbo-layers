import * as fs from 'fs';
import * as path from 'path';

test('Node.js packager bundles the AWS SDK', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '../.projen/tasks.json'), 'utf8'));
  const step = manifest.tasks['bundle:package-nodejs.lambda'].steps[0];
  const command = step.execArgs ?? step.exec.split(/\s+/);

  expect(command).toContain('esbuild');
  expect(command).not.toContain('--external:@aws-sdk/*');
});
