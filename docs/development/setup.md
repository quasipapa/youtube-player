# Development setup

## Prerequisites

All project commands run on a Linux **development host**. The development host
is the system that stores the repository and runs Git, Node.js, npm and Docker
for it. Two kinds of development host are supported:

| Development host | Typical use | Docker setup |
| --- | --- | --- |
| WSL 2 on Windows | Local Windows workstation | Docker Desktop with WSL integration, or Docker Engine inside the WSL distribution |
| Ubuntu or Debian | Local Linux workstation, or a remote machine (server, virtual machine or cloud instance) reached over SSH | Docker Engine from Docker's package repository |

Every development host requires:

- the repository stored in the development host's Linux filesystem (in WSL,
  not under `/mnt/<drive>`)
- Git installed on the development host
- Docker Engine and the Docker Compose plugin available to the developer on
  the development host
- Node.js and npm meeting the minimums in the
  [project version matrix](versions.md), installed on the development host

The developer must be able to run both the Docker CLI and Docker Compose from
a shell on the development host. Project commands must not need a `sudo`
prefix.

### WSL 2 on Windows

Use one of the official Docker setup paths:

- With Docker Desktop, enable its
  [WSL 2 backend and integration for the development distribution](https://docs.docker.com/desktop/features/wsl/).
- With Docker Engine inside the WSL distribution, follow Docker's
  [post-installation steps for non-root access](https://docs.docker.com/engine/install/linux-postinstall/).

Run all project commands in the WSL distribution, never with Windows
installations of Git, Node.js or npm (see [IDE setup](#ide-setup)).

### Ubuntu or Debian

This path applies to a local Linux workstation and to a remote development
host. On a remote host, perform every step in an SSH session on that host;
[remote development](#remote-development) describes the additional steps.

1. Install Docker Engine and the Compose plugin from Docker's package
   repository, following Docker's guide for
   [Ubuntu](https://docs.docker.com/engine/install/ubuntu/) or
   [Debian](https://docs.docker.com/engine/install/debian/).
2. Follow Docker's
   [post-installation steps for non-root access](https://docs.docker.com/engine/install/linux-postinstall/).
   The new `docker` group membership applies to new login sessions only; log
   out and in again, or open a new SSH session.
3. Install Node.js and npm meeting the minimums in the
   [version matrix](versions.md). The `nodejs` packages in the Ubuntu and
   Debian archives can be older than these minimums; check their version
   before using them. Otherwise install a release from
   [nodejs.org](https://nodejs.org/en/download) or through a Node.js version
   manager. Make sure that login shells, non-interactive SSH commands and IDE
   remote sessions all resolve the same `node` and `npm` executables.
4. Install Git, for example with `sudo apt install git`.

Installing system packages needs administrative permission. Project commands
afterwards do not.

The project does not declare specific Ubuntu or Debian releases. Use a release
that is still supported by its distribution and by Docker Engine.

### Docker permissions

Membership in the `docker` group grants root-level privileges. Follow Docker's
security guidance and do not make the Docker socket world-writable.

### Verify the prerequisites

Verify the prerequisites from a shell on the development host (the WSL shell,
a local Linux terminal or an SSH session on the remote host):

```bash
git --version
docker --version
docker compose version
docker ps
node --version
npm --version
```

Expected result:

| Check | Required result |
| --- | --- |
| `git --version` | Git reports an installed version |
| `docker --version` | The Docker CLI reports an installed version |
| `docker compose version` | The Compose plugin reports an installed version |
| `docker ps` | The command succeeds without `sudo` and without a daemon permission error; an empty container list is valid |
| `node --version` | Meets the Node.js minimum in the [version matrix](versions.md) |
| `npm --version` | Meets the npm minimum in the [version matrix](versions.md) |

The project does not currently declare a minimum Docker or Git version. Use a
maintained release compatible with the selected development host.

## Project dependencies

Install the locked JavaScript and PHP development dependencies:

```bash
npm ci
npm run composer:install
```

Expected result: `npm ci` recreates `node_modules/` from `package-lock.json`.
The Composer command creates or updates `vendor/` from `composer.lock`.

npm 11 runs dependency install scripts only after they are approved, and the
project approves none. `npm ci` therefore reports packages whose install
scripts were skipped (`npm install-scripts ls` lists them). This is expected:
`npm run check` and `npm run test:local` do not depend on those scripts. Do
not approve install scripts locally to silence the notice; an approval is a
reviewed project change.

PHP and Composer are not required on the host. `scripts/composer.sh` declares
the Composer container version recorded in the
[version matrix](versions.md) and runs Composer in that container. Developers
do not need to pin or configure this version themselves. Docker downloads the
image on first use if it is not already available. Changing the Composer version
is a reviewed project change to that script.

`scripts/i18n.sh` runs WP-CLI in a pinned container for the same reason: the
translation catalogs must be reproducible, and their content depends on the
WP-CLI release. When changing that version, regenerate the catalogs in the same
change and confirm that two consecutive `npm run i18n:check` runs pass.

Do not edit `node_modules/`, `vendor/` or `build/`.

### Intentional dependency updates

For normal setup and after switching branches, use `npm ci`.

To preserve the dependency graph recorded in `package-lock.json`, do not use an
unqualified `npm install` for normal installation. Use `npm ci` instead. It
fails when `package.json` and the lockfile disagree.

For an intentional dependency update, perform the applicable action:

| Dependency type | Action |
| --- | --- |
| Direct npm development dependency | Run `npm install --save-dev --save-exact <package>@<version>` and retain the resulting changes to `package.json` and `package-lock.json` |
| Transitive npm dependency | Update the direct dependency that introduces it; if the project uses an `overrides` entry, update that exact value and run `npm install --package-lock-only` |
| Composer development dependency | Run `npm run composer:update -- <vendor/package>`; omit the package name only when all Composer dependencies should be updated |
| GitHub Action | Replace the action revision with the reviewed release's full commit SHA and update its version comment |
| Composer container image | Update every matching version reference in the wrapper, CI configuration, browser fixtures and documentation |

After an `overrides` change, run `npm ls --all`. npm may keep an existing lock
entry that the new override no longer allows and report it as `invalid`.
`npm update --package-lock-only <package>` does not always fix this. In that
case, delete only the reported entry and its nested entries from
`package-lock.json`. Run `npm install --package-lock-only` again and repeat
`npm ls --all` until it reports no invalid or missing entries.

Inspect the resulting manifest and lockfile diff. Then recreate the local
installation and run the project gates:

```bash
npm ci
npm run composer:install
npm run check:docs
npm run test:local
```

Expected result: installation from the updated lockfiles succeeds. The
documentation check and complete local quality gate pass.

The JavaScript unit suite runs on Vitest 5 through `wp-scripts test-unit-js`
with the project-owned `vitest.config.mjs` (jsdom environment, style mock,
console guard and browser globals in `tests/vitest/`). Vitest and Vite are
direct development dependencies because `@wordpress/scripts` no longer bundles
a test runner; ESLint rules for tests come from `@vitest/eslint-plugin` in
`eslint.config.cjs`. Keep `vitest.config.mjs` and `eslint.config.cjs` in sync
when changing the unit-test tooling.

The required security review, Dependabot handling, CI checks and release rules
are defined in [maintenance](../operations/maintenance.md).

## WordPress environments

No separate WordPress installation or manual WordPress configuration is
required. The locally installed [`@wordpress/env`](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/)
package provisions WordPress, its database and the configured PHP runtime in
Docker. It also maps this repository into the WordPress plugin directory.

All `env:*` npm scripts and the quality-gate scripts run `wp-env` through
`scripts/wp-env.sh`. The wrapper stores the environment state in
`.wp-env-home/` inside the repository, unless `WP_ENV_HOME` is set. An
environment provisioned before this wrapper existed lives in `~/.wp-env` and is
not found by the npm scripts; remove it with `npx wp-env destroy` (without the
wrapper) if it is no longer needed.

### Daily development environment

Start the development site:

```bash
npm run env:start
```

On the first run, `wp-env` downloads and initializes the required Docker images
and WordPress sources. `.wp-env.json` configures:

| Setting | Value or behavior |
| --- | --- |
| WordPress | Current production release selected by `wp-env` when the environment is provisioned |
| PHP | Configured daily-environment version in the [version matrix](versions.md) |
| URL | <http://localhost:8888> |
| Plugin mapping | Repository root → `wp-content/plugins/yt-playlist-player` |
| Startup action | Activate `yt-playlist-player` |
| Debugging | `WP_DEBUG` and `SCRIPT_DEBUG` enabled |

Expected result: the command reports that WordPress is running. The site and
administration area respond at <http://localhost:8888>. The local-only initial
login is `admin` / `password`.

Use these commands to manage the daily environment:

| Command | Purpose and expected result |
| --- | --- |
| `npm run env:status` | Show whether the WordPress containers are running and list their ports |
| `npm run env:logs` | Print the current environment logs once and then exit |
| `npm run env:stop` | Stop the containers while retaining the site database for the next start |
| `npm run env:reset` | Delete the site's content and settings, then restore a clean WordPress database |
| `npm run env:destroy` | After confirmation, remove the environment's containers, networks, volumes, images and generated files; the next start provisions it again |

`env:reset` and `env:destroy` discard local site data.

### Isolated test environment

Start the environment used by the complete local quality gate:

```bash
npm run env:test:start
```

`.wp-env.test.json` creates an independent site with the WordPress and PHP
integration versions in the [version matrix](versions.md) and port 8889. On
every start it upgrades the site database to the configured WordPress version,
installs and activates Plugin Check and activates this plugin. The database
upgrade keeps a retained site usable after the configured WordPress version
changes; without it, admin pages redirect to the database update screen.

Expected result: the isolated WordPress site responds at
<http://localhost:8889>. Its initial login is also `admin` / `password`.

Stop it after inspection or testing:

```bash
npm run env:test:stop
```

Expected result: the test containers stop. Their stored site data remains
available for the next start.

`npm run test:local` and `npm run test:minimum` start their environment
themselves and stop it again after a successful run. After a failed run the
environment keeps running for inspection; see the
[development workflow](workflow.md#quality-gates).

The test environment runs the current WordPress release, the one declared as
`Tested up to` in `readme.txt`, with a maintained PHP version. The
minimum-platform environment from `.wp-env.minimum.json` runs the declared
WordPress and PHP minimums together (`npm run test:minimum`, see the
[development workflow](workflow.md#quality-gates)). It also installs and
activates Plugin Check. The
[version matrix](versions.md) lists the concrete versions of both environments.

## Browser for manual testing

Use a normal desktop browser to open the daily development site at
<http://localhost:8888>. No Playwright installation is required for manual
testing. Use the local credentials only for these disposable development
environments. On a remote development host, first forward the ports to the
local machine as described in [remote development](#remote-development).

The isolated site at <http://localhost:8889> can also be opened manually while
it is running. Reserve it for reproducing the automated environment or
inspecting a failed quality-gate run. Manual acceptance procedures are in the
[manual acceptance checks](../testing/manual-acceptance.md).

## Browser for automated testing

The **complete local quality gate** is the `npm run test:local` command described
in the [development workflow](workflow.md). It starts the isolated WordPress
site and runs Plugin Check plus every Playwright suite.

By default, the gate starts the Playwright version from the
[version matrix](versions.md) in the matching official Docker image. It connects
that browser server to the test site on port 8889. No browser installation is
required on the development host, on the Windows host of a WSL setup, or on the
local machine of a remote setup. The temporary Playwright container is removed
when the script exits.

To run Playwright directly on the development host instead, install Chromium and
its system dependencies:

```bash
npx playwright install chromium
npx playwright install-deps chromium
```

Expected result: the Playwright version installed in `node_modules/` has a
matching local Chromium executable and the required Linux libraries. The system
dependency command may request administrative permission. It installs packages
only on Linux distributions that Playwright supports, which include current
Ubuntu and Debian releases.

Start the isolated WordPress environment and pass its URL when running all
browser suites locally:

```bash
npm run env:test:start
WP_E2E_BASE_URL=http://localhost:8889 npm run test:browser
```

Expected result: the production assets build and all Playwright suites pass in
headless Chromium. `WP_E2E_BASE_URL` enables the WordPress editor and frontend
integration suite; without it, that suite is skipped.

For an existing remote Playwright server, set `PW_TEST_CONNECT_WS_ENDPOINT`.
Set `WP_E2E_BASE_URL` as well when the WordPress test site is not available at
<http://localhost:8889>.

## Remote development

In a remote setup, the development host is an Ubuntu or Debian machine reached
over SSH. The local machine only runs the SSH client, the IDE front end and a
desktop browser. Set up the remote host as described under
[Ubuntu or Debian](#ubuntu-or-debian).

### Repository and Git access

Clone the repository on the remote host and run every project command there.
Do not edit a local copy and synchronize files to the host. Configure the Git
identity on the remote host, and authenticate it for GitHub, for example with an
SSH key on the remote host or `gh auth login`. Never store tokens in the
repository.

### Opening the WordPress sites

`wp-env` configures each site with a `http://localhost:<port>` address, and
WordPress redirects other host names to that address. Open the sites through
SSH port forwarding so that the local browser reaches them as `localhost`:

```bash
ssh -L 8888:localhost:8888 -L 8889:localhost:8889 -L 8890:localhost:8890 <user>@<remote-host>
```

| Local port | Site |
| --- | --- |
| 8888 | Daily development environment |
| 8889 | Isolated test environment |
| 8890 | Minimum-platform environment |

Expected result: while the SSH session is open, <http://localhost:8888> on the
local machine shows the daily development site running on the remote host.
IDE remote extensions can forward the same ports; in Visual Studio Code, use
the **Ports** view of a Remote - SSH session.

To keep the forwarding in a reusable form, add a host entry to the SSH client
configuration of the local machine, for example `~/.ssh/config` in WSL on a
Windows workstation. Add one `LocalForward` line per port:

```text
Host <dev-host>
    HostName <dev-host-name-or-address>
    User <user>
    IdentityFile ~/.ssh/<private-key-file>
    IdentitiesOnly yes
    LocalForward 8888 localhost:8888
    LocalForward 8889 localhost:8889
    LocalForward 8890 localhost:8890
```

Then `ssh <dev-host>` opens the session with all forwards. When the SSH client
runs in WSL 2, Windows reaches forwarded ports as `localhost` as well. A Windows
browser then opens <http://localhost:8888> while the session in WSL is open.

Without WSL, configure the same forwards in PuTTY under
**Connection → SSH → Tunnels**. For each port, enter it as **Source port** and
`localhost:<port>` as **Destination**, keep **Local**, select **Add**, and save
the session.

Use the same port number on both sides. SSH accepts a different local port,
for example `LocalForward 9888 localhost:8888`. WordPress, however, redirects
every request to its configured address `http://localhost:8888`, which is not
forwarded in that case.

### Port exposure

Docker publishes the `wp-env` ports on all IPv4 and IPv6 addresses of the
remote host, and
[Docker's firewall rules take precedence over `ufw`](https://docs.docker.com/engine/network/packet-filtering-firewalls/).
Each environment publishes two ports: WordPress on 8888, 8889 or 8890, and its
MySQL database on a port that Docker chooses at random (for example 32768).
`docker ps` lists both.

The sites use the default credentials `admin` / `password` and enable debug
output, so neither port must be reachable from other machines. When the remote
host is reachable from other machines, use a firewall in front of the host, such
as the hypervisor firewall, the network firewall or the cloud provider's
security group. Allow only the ports the host needs, for example SSH, and block
all other incoming traffic. A rule that blocks only ports 8888 to 8890 misses
the randomly chosen database ports. Open the sites only through the SSH port
forwarding above.

### Long-running commands

The complete local quality gate runs entirely on the remote host, including its
Playwright browser container; it needs no port forwarding. A closed SSH
connection ends commands started in that session. Run long commands such as
`npm run test:local` inside a terminal multiplexer such as `tmux` when the
connection may drop.

## IDE setup

Any IDE may be used if it can run its version-control integration, terminal,
tasks and run configurations on the development host: in the same WSL
distribution as the repository, or on the remote host.

The IDE must use:

- the Git executable installed on the development host
- the Node.js runtime installed on the development host
- the npm installation associated with that Node.js runtime

In a WSL setup, do not run project commands with Windows installations of Git,
Node.js or npm. Mixing Windows and WSL tools can produce different paths,
permissions, line endings and dependency binaries. In a remote setup, do not run
project commands with tools installed on the local machine for the same reason.

Examples:

- JetBrains IDEs can be configured to use
  [Git from WSL](https://www.jetbrains.com/help/idea/set-up-a-git-repository.html)
  and a [Node.js runtime from WSL](https://www.jetbrains.com/help/idea/developing-node-js-applications.html).
  For a remote host, use
  [JetBrains remote development](https://www.jetbrains.com/help/idea/remote-development-overview.html),
  which runs the IDE backend on that host.
- Visual Studio Code can open the repository through its
  [WSL development support](https://code.visualstudio.com/docs/remote/wsl) or,
  for a remote host, through
  [Remote - SSH](https://code.visualstudio.com/docs/remote/ssh).
  Extensions, terminals and project commands then run on the development host.

Verify the configuration in the IDE's integrated terminal:

```bash
command -v git
command -v node
command -v npm
node --version
npm --version
```

Expected result: all three executable paths are Linux paths on the development
host (inside the WSL distribution, or on the remote host). The
Node.js and npm versions satisfy the minimum versions documented under
[prerequisites](#prerequisites).

Where supported, mark `node_modules`, `vendor`, `build`, `dist` and `coverage`
as excluded directories. Shared formatting rules come from `.editorconfig` and
the repository commands; IDE-specific formatting is not authoritative.
