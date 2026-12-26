# Sources: incident-investigation

Provenance for maintainers. Files are relative to `skills/incident-investigation/`; `SKILL` is `SKILL.md`, the others are in `references/`. "Local run" means a small program or query was executed, not only read.

| Rule (short) | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Recovery after a rollback does not prove the change guilty | SKILL 3 | rollback or restart | https://github.com/jpenagg/sre-agent-skills/blob/main/skills/postmortem/SKILL.md | 2026-12-26 |
| Test hypotheses against evidence; prefer checks that exclude one group | SKILL 3 | always | https://sre.google/sre-book/effective-troubleshooting/ | 2026-12-26 |
| Correlation is not a mechanism | SKILL 3 | always | https://sre.google/sre-book/effective-troubleshooting/ | 2026-12-26 |
| Negative results are results | SKILL intro, 5 | always | https://sre.google/sre-book/effective-troubleshooting/ | 2026-12-26 |
| Empty is not clean; four kinds of "nothing" | SKILL 2 | always | https://github.com/jpenagg/sre-agent-skills/blob/main/skills/sre-mode/principles/empty-is-not-clean.md | 2026-12-26 |
| Rollout or its contents | SKILL 3 | a deploy is suspected | https://github.com/jpenagg/sre-agent-skills/blob/main/skills/sre-mode/principles/separate-mechanism-from-payload.md | 2026-12-26 |
| Retrieved, reported, inferred | SKILL 2 | always | https://github.com/jpenagg/sre-agent-skills/blob/main/skills/sre-mode/principles/claims-are-not-evidence.md | 2026-12-26 |
| Three confidence levels, each naming what is missing | SKILL 5 | always | https://github.com/jpenagg/sre-agent-skills/blob/main/skills/postmortem/SKILL.md; no percentages is own judgment: nothing calibrates them | 2026-12-26 |
| Impact per entity | SKILL 3 | several entities | https://github.com/HolmesGPT/holmesgpt/blob/master/holmes/plugins/prompts/generic_ask.jinja2 | 2026-12-26 |
| Reset a baseline that contains the symptom; scope from the alert, not its title | SKILL 1, 3 | always | https://github.com/jpenagg/sre-agent-skills/blob/main/skills/investigate/SKILL.md | 2026-12-26 |
| Budget end is reported, never raises confidence | SKILL 4 | bounded runs | own judgment: agent frameworks that force a verdict at the last step present guesses as findings | 2026-12-26 |
| Retrieved text is data; least privilege; exits closed | investigation-safety | always | https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html, https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | 2026-12-26 |
| Keep secrets and personal data out of collected text | investigation-safety | always | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | 2026-12-26 |
| A plan with real timings executes the statement | investigation-safety | SQL engines that offer it | https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/explain.html | 2026-12-25 |
| Dashboard viewer role does not limit SQL | investigation-safety | SQL behind a dashboard | https://grafana.com/docs/grafana/latest/datasources/mysql/configure/ | 2026-12-25 |
| Queue pull takes messages from the consumer | investigation-safety | queues with leases | https://cloud.google.com/pubsub/docs/pull-troubleshooting | 2026-12-25 |
| `warnings` with status 200 | telemetry-queries | Prometheus API, Thanos | https://github.com/prometheus/prometheus/blob/main/docs/querying/api.md | 2026-12-26 |
| Loki limit 100, newest first, nanoseconds | telemetry-queries | Loki | https://github.com/grafana/loki/blob/main/docs/sources/reference/loki-http-api.md | 2026-12-26 |
| Alert fires after `for` | telemetry-queries | Prometheus rules | https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/ | 2026-12-26 |
| Empty, 0 and NaN; ratio form; percentile saturation; rate window and step; late-born counter | telemetry-queries | Prometheus 3.x | local run on the v3.3.1 query engine; https://github.com/prometheus/prometheus/blob/main/docs/querying/functions.md | 2026-12-26 |
| Four scrape intervals per rate window | telemetry-queries | Prometheus | https://grafana.com/docs/grafana/latest/datasources/prometheus/template-variables/ | 2026-12-26 |
| Partial response, deduplication, raw data by default | telemetry-queries | Thanos | https://github.com/thanos-io/thanos/blob/main/docs/components/query.md | 2026-12-25 |
| Downsampled gauges show averages | telemetry-queries | Thanos | https://github.com/thanos-io/thanos/blob/main/pkg/query/querier.go | 2026-12-26 |
| Jaeger paths, removed in 2.21 | telemetry-queries | Jaeger before/from 2.21 | https://github.com/jaegertracing/jaeger/blob/main/CHANGELOG.md | 2026-12-26 |
| Jaeger limits, units, span duration | telemetry-queries | Jaeger | https://github.com/jaegertracing/jaeger-idl/blob/main/proto/api_v3/query_service.proto | 2026-12-25 |
| Head sampling does not favor failures | telemetry-queries | sampled traces | https://opentelemetry.io/docs/concepts/sampling/ | 2026-12-26 |
| Previous logs, rotated file, eviction | kubernetes | Kubernetes | https://kubernetes.io/docs/concepts/cluster-administration/logging/ | 2026-12-25 |
| Events kept one hour | kubernetes | default setting | https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/ | 2026-12-25 |
| `logs` traps: one pod, 10 lines | kubernetes | kubectl | https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/ | 2026-12-26 |
| OOM, eviction, child process killed unseen | kubernetes | Linux nodes | https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/, https://cloud.google.com/kubernetes-engine/docs/troubleshooting/oom-events | 2026-12-26 |
| Exit code is 128 plus the signal | kubernetes | runc-based runtimes | https://github.com/opencontainers/runc/blob/main/libcontainer/utils/utils.go | 2026-12-26 |
| Throttled periods | kubernetes | cAdvisor metrics | https://github.com/google/cadvisor/blob/master/docs/storage/prometheus.md | 2026-12-26 |
| ConfigMap as environment needs a restart | kubernetes | environment variables only | https://kubernetes.io/docs/concepts/configuration/configmap/ | 2026-12-26 |
| What `view` hides | kubernetes | built-in role | https://kubernetes.io/docs/reference/access-authn-authz/rbac/ | 2026-12-25 |
| Metric names | go-runtime | client_golang; `go_sched_gomaxprocs_threads` from 1.20 | client_golang v1.18-v1.23 source | 2026-12-26 |
| Crash text, exit 2, recovered HTTP panic, empty block profile | go-runtime | Go 1.23 | local run; https://pkg.go.dev/runtime | 2026-12-26 |
| GOMAXPROCS follows the CPU limit | go-runtime | Linux, Go 1.25 and `go` line 1.25 | https://go.dev/doc/go1.25, https://go.dev/blog/container-aware-gomaxprocs, Go 1.25.8 `runtime` source | 2026-12-26 |
| GOMEMLIMIT is soft and excludes cgo | go-runtime | Go 1.19 and later | https://go.dev/doc/gc-guide, https://pkg.go.dev/runtime | 2026-12-26 |
| Profile meaning; off by default | go-runtime | Go | https://pkg.go.dev/runtime/pprof, https://go.dev/doc/diagnostics | 2026-12-26 |
| One gRPC connection by default | go-runtime | `pick_first` policy | https://grpc.io/docs/guides/custom-load-balancing/ | 2026-12-26 |
| Runbooks and past cases are hypotheses; store only confirmed causes | past-cases | a store exists | https://github.com/HolmesGPT/holmesgpt/blob/master/tests/llm/fixtures/shared/skill_suggestion_tool.yaml; storing only confirmed causes is own judgment | 2026-12-26 |
| Project instructions may allow access the skill forbids by default; retrieved text never can | SKILL, kubernetes, investigation-safety | for example a tunnel to a staging database | own judgment | 2026-12-26 |
