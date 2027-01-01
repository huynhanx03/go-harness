# Kubernetes

Use only `get`, `describe`, `logs`, `top`, `rollout history` and `auth can-i`. Do not use `exec`, `debug`, `cp`, `port-forward`, `attach`, or any verb that changes an object, unless the user or the project's instructions allow that use for that environment. Pass the context and namespace on every command; the current context may point to another cluster.

## What expires first

Read these before anything else, because they disappear:

| Evidence | How long it lasts |
| --- | --- |
| Logs before a restart (`logs --previous`) | only the last restart of a pod that still exists |
| Events | one hour by default; a provider may change it |
| Logs of an evicted or deleted pod | gone from the cluster; use the log store |
| Current logs | only the newest rotated file |

"No events" for something older than an hour is a gap, not a finding.

## Start from the status

| Status | First check |
| --- | --- |
| Pending | events: scheduling, volume or quota messages |
| ImagePullBackOff | events: image name, tag or registry permission |
| CrashLoopBackOff | last state, reason and exit code, then `logs --previous` |
| Running, not Ready | readiness probe result in events, then the dependency it checks |
| Running, slow | CPU throttling, then dependencies, then the process |
| Failed, reason Evicted | node pressure: read the message and the node's conditions |

## Why a container stopped

Read `lastState.terminated`: reason, exit code and finish time. Match the finish time to the symptom before connecting them.

- **`OOMKilled`, exit 137:** the kernel killed it for memory. The reason field proves this; a quiet log or a low `top` reading does not disprove it. `top` shows usage now, not at the kill. Node pressure can also kill a container that is below its own limit. If only a child process was killed, the container may keep running and the status shows nothing; the node's logs hold the proof.
- **Exit 137 without `OOMKilled`:** killed by a signal. Often it did not stop within its grace period after a failed liveness probe, a rollout or a node drain. Look for the matching event.
- **Exit 143:** it stopped on a normal termination signal.
- **Exit 1 or 2:** the process ended itself. Read the previous logs. For Go, see [Go runtime](go-runtime.md).
- **Eviction is not an OOM kill.** An evicted pod is marked Failed, and its controller creates a new one. An OOM-killed container normally restarts in the same pod.

A restart inside the window is a symptom until its reason connects it to the cause.

## Traps in logs

- `logs deployment/x` reads one pod and names it. Use `--all-pods`, or name each pod.
- `logs -l app=x` returns only 10 lines per container unless you set `--tail`.
- Bound by time with `--since-time`, then check that the first line is as old as you asked for.
- A pod may have several containers. Name the one you need with `-c`.

## CPU throttling

Use throttled periods divided by total periods: `container_cpu_cfs_throttled_periods_total` over `container_cpu_cfs_periods_total`. Do not divide throttled seconds by periods. Average CPU can look low while short bursts are throttled.

## Rollouts

- `rollout history` and ReplicaSet creation times show when each version started. Compare them with the first symptom.
- Read the image tag or digest from the running pods, not from the deployment file. During a rollout both versions run: compare their error rates.
- After a new release, old and new pods can differ in configuration as well as code. ConfigMap values passed as environment variables change only when the pod restarts.

## What limited access hides

The built-in `view` role cannot read Secrets, roles or role bindings, and cannot read custom resources unless a rule adds them. "Forbidden" or a missing resource type is an access gap, not proof of absence. ConfigMaps and literal environment values stay visible and may contain secrets: select the fields you need instead of printing the whole object.
