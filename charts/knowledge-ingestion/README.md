# knowledge-ingestion

Deploys the ingestion job of [Knowledge](https://github.com/kalisio/knowledge). The job clones a workspace of repositories and indexes their code into [Qdrant](https://qdrant.tech/). The [knowledge-api](../knowledge-api/README.md) chart serves the result.

The workspace is wiped between runs on purpose: repositories already on disk are not fetched again. The indexed state is kept in Qdrant, so that embedding stays incremental.

## Prerequisites

- A Qdrant server.
- A Secret named after `global.secret`, or after the release by default, with the key `kalisio-github-token`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/knowledge-ingestion -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/knowledge-ingestion` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `0 3 * * *` | Schedule of the job |
| `deadline` | integer | `10800` | Maximum duration of the job, in seconds |
| `autoRemoveJobAfter` | integer | `172800` | Delay before a finished job is removed, in seconds |
| `env.qdrantUrl` | string | `http://qdrant:6333` | URL of Qdrant (`QDRANT_URL`) |
| `env.qdrantCollectionCode` | string | `kalisio_code` | Qdrant collection holding the code (`QDRANT_COLLECTION_CODE`) |
| `env.qdrantCollectionMetadata` | string | `knowledge_metadata` | Qdrant collection holding the metadata (`QDRANT_COLLECTION_METADATA`) |
| `env.embeddingModel` | string | `Qwen/Qwen3-Embedding-0.6B` | Embedding model. It must be the same for the API and the ingestion job (`EMBEDDING_MODEL`) |
| `env.embeddingBatchSize` | string | `8` | Batch size of the embedding (`EMBEDDING_BATCH_SIZE`) |
| `env.kliOrganization` | string | `kalisio` | Organization of the workspace to clone (`KLI_ORGANIZATION`) |
| `env.kliWorkspace` | string | `apps` | Workspace to clone and index (`KLI_WORKSPACE`) |
| `env.indexedRepositories` | string | `""` | Repositories to index. All the repositories of the workspace are indexed when empty (`INDEXED_REPOSITORIES`) |
| `env.kalisioGithubToken` | object | `{"secret": "", "key": ""}` | GitHub token used to clone the repositories over HTTPS. Read from the key `kalisio-github-token` by default (`KALISIO_GITHUB_TOKEN`) |
| `env.logLevel` | string | `INFO` | Log level (`LOG_LEVEL`) |
| `rawEnv.DEVELOPMENT_DIR` | string | `/workspace` | Root directory of the workspace |
| `rawEnv.KALISIO_DEVELOPMENT_DIR` | string | `/workspace/kalisio` | Directory of the Kalisio repositories |
| `rawEnv.KALISIO_DEVELOPMENT_JOBS_DIR` | string | `/workspace/kalisio` | Directory of the Kalisio job repositories |
| `rawEnv.IRSN_DEVELOPMENT_DIR` | string | `/workspace/irsn` | Directory of the IRSN repositories |
| `rawEnv.AIRBUS_DEVELOPMENT_DIR` | string | `/workspace/airbus` | Directory of the Airbus repositories |
| `dataMountPath` | string | `/workspace` | Path where the workspace is mounted |
| `dataVolume.emptyDir.sizeLimit` | string | `8Gi` | Size limit of the workspace volume |
| `resources` | object | `{"requests": {"cpu": "500m", "memory": "2Gi"}}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 57439, "fsGroup": 57439}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/knowledge-ingestion -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
