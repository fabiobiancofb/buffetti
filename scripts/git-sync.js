#!/usr/bin/env node

const { execSync, spawnSync } = require('node:child_process');

try {
  execSync('git fetch -pP', { stdio: 'inherit' });
} catch (error) {
  console.error('Errore durante git fetch:', error.message);
  process.exit(1);
}

let goneBranchesOutput, activeBranchesOutput;

try {
  goneBranchesOutput = execSync(
    'git for-each-ref --format "%(refname:short) %(upstream:track)" refs/heads',
  ).toString();
} catch (error) {
  console.error('Errore durante git for-each-ref:', error.message);
  process.exit(1);
}

const goneBranches = goneBranchesOutput
  .split(/(?:\r?\n)+/)
  .map((line) => line.trim().split(/\s+/, 2))
  .filter(([, upstream]) => upstream === '[gone]')
  .map(([branch]) => branch)
  .filter(Boolean);

if (goneBranches.length === 0) {
  console.log('Nessun branch da ripulire.');
  process.exit(0);
}

try {
  activeBranchesOutput = execSync('git worktree list --porcelain').toString();
} catch (error) {
  console.error('Errore durante git worktree list:', error.message);
  process.exit(1);
}

const activeBranches = activeBranchesOutput
  .split(/(\r?\n)+/)
  .map((line) => line.trim())
  .filter((line) => line.startsWith('branch refs/heads/'))
  .map((line) => line.slice(18))
  .filter(Boolean);

const branchesToDelete = goneBranches
  .filter((branch) => !activeBranches.includes(branch))
  .sort();

if (branchesToDelete.length === 0) {
  console.log(
    'Nessun branch da eliminare (tutti i branch "gone" sono attivi in worktree).',
  );
  process.exit(0);
}

console.log('Branch da eliminare:', branchesToDelete.join(', '));

try {
  spawnSync('git', ['branch', '-D', ...branchesToDelete], { stdio: 'inherit' });
} catch (error) {
  console.error('Errore durante eliminazione branch:', error.message);
  process.exit(1);
}
