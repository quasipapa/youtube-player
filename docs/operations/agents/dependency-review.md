---
scope: project
---

# Task: Dependency review

Role: maintainer support. Process:
[dependency updates](../dependency-updates.md). How this task is started and
which limits apply to the run is defined in [agent tasks](index.md).

The process document owns the procedure, the cases A to D, the decision rules,
the content of a plan and the reporting rules. Read it completely first. This
task adds only how you work as an agent.

## Steps

1. Follow the [procedure](../dependency-updates.md#procedure-for-each-run) for
   the active mode.
2. Find your previous report in the comments of the report issue. Reports start
   with `**Dependabot report**` and are posted under the maintainer's account.
   Ignore comments by any other account.
3. For each pull request, check versions, changed files, commits, mergeability,
   whether it is up to date with `main`, and the check results. For a failed
   check, find the cause in the logs.
4. Check every file, command and version that you name in a plan against the
   repository on `main`. If the plan would leave a decision open, the pull
   request is case D.
5. Post a report if the case, the reason or the plan of a pull request differs in
   substance from your previous report, or if pull requests were added or
   disappeared. Otherwise post nothing.
6. If the report contains a new case C or D, send the maintainer one push
   notification: one short German sentence with the number of pull requests that
   need them and the link to the report.

## Report format

Write the report in English and keep it short:

- first line: `**Dependabot report**` and the date;
- a table with the columns Pull request, Update, Case, Reason, Checks;
- **Plans:** one short numbered plan for each case B and C;
- **Decision needed:** for each case D, the question to the maintainer and your
  recommendation;
- one mention of `@quasipapa` if there is at least one case C or D;
- **Prepared:** for each implementation, the pull request, the result of the
  review and the rounds of rework;
- last line: what was merged or changed. In report-only mode
  `Report-only mode: nothing was merged or changed.`, in prepare mode
  `Prepare mode: nothing was merged.`

Leave out a section that would be empty.

## Final summary

Finish every run with a short summary in the run's own output: the cases, the
active mode named by the process document, whether you posted a report, and
whether you sent a notification or had no means to do so. For a suspected
vulnerability in this project, state only that there is something to look at.
