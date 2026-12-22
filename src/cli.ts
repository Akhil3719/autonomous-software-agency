import chalk from 'chalk';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { AgencyOrchestrator } from './core/orchestrator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const baseDir = path.resolve(__dirname, '..');

async function main() {
  const args = process.argv.slice(2);
  const prompt = args.join(' ') || 'AI Habit Tracker with Stripe Billing & Auth';

  console.log(chalk.bold.magenta('\n================================================================'));
  console.log(chalk.bold.cyan('  🤖 AUTONOMOUS SOFTWARE AGENCY • MULTI-AGENT SWARM ENGINE'));
  console.log(chalk.gray('  Parallel Worktrees • Autonomous Agents • Antigravity Powered'));
  console.log(chalk.bold.magenta('================================================================\n'));

  console.log(chalk.yellow(`🎯 Client Brief: "${prompt}"\n`));

  const orchestrator = new AgencyOrchestrator(baseDir);

  orchestrator.subscribe((state) => {
    const latestLog = state.logs[state.logs.length - 1];
    if (latestLog) {
      const tag = chalk.bold.blue(`[${latestLog.agent.toUpperCase()}]`);
      if (latestLog.level === 'success') {
        console.log(`${tag} ${chalk.green(latestLog.message)}`);
      } else if (latestLog.level === 'warn') {
        console.log(`${tag} ${chalk.yellow(latestLog.message)}`);
      } else if (latestLog.level === 'error') {
        console.log(`${tag} ${chalk.red(latestLog.message)}`);
      } else {
        console.log(`${tag} ${latestLog.message}`);
      }
    }
  });

  const outputPath = await orchestrator.runProject(prompt);

  console.log(chalk.bold.green('\n================================================================'));
  console.log(chalk.bold.green(`  🎉 RELEASE SUCCESSFUL!`));
  console.log(chalk.white(`  Project shipped to: ${chalk.bold.yellow(outputPath)}`));
  console.log(chalk.white(`  To run the built app:`));
  console.log(chalk.cyan(`    cd "${outputPath}"`));
  console.log(chalk.cyan(`    start.bat   (or npm install && npm start)`));
  console.log(chalk.bold.green('================================================================\n'));
}

main().catch((err) => {
  console.error(chalk.red('Fatal Agency Error:'), err);
  process.exit(1);
});
