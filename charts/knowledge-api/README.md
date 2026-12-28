# knowledge-api

Deploys the API of [Knowledge](https://github.com/kalisio/knowledge), a retrieval service (RAG) over the Kalisio code corpus. The API only reads the collections filled by the [knowledge-ingestion](../knowledge-ingestion/README.md) job.

## Prerequisites

- A Qdrant server filled by the [knowledge-ingestion](../knowledge-ingestion/README.md) job.
- A Secret named after `global.secret`, or after the release by default, with the key `llm-api-key`. See [secret references](../kargo/README.md#secret-references).
- An ingress controller matching `ingress.className`, when the ingress is enabled.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/knowledge-api -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `kalisio/knowledge-api` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the pods to restart on upgrade and the image to be pulled again |
| `containerPort` | integer | `8187` | Port the container listens to |
| `livenessEndpoint` | string | `/health` | HTTP path of the liveness probe |
| `distribution.enabled` | boolean | `false` | Enables the distribution of services between applications |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `8080` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `false` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `ingress.annotations` | object | `{}` | Annotations added to the ingress. Evaluated as a template |
| `ingress.additionalHosts` | list | `[]` | Additional hosts served by the ingress |
| `env.qdrantUrl` | string | `http://qdrant:6333` | URL of Qdrant (`QDRANT_URL`) |
| `env.qdrantCollectionCode` | string | `kalisio_code` | Qdrant collection holding the code (`QDRANT_COLLECTION_CODE`) |
| `env.qdrantCollectionMetadata` | string | `knowledge_metadata` | Qdrant collection holding the metadata (`QDRANT_COLLECTION_METADATA`) |
| `env.embeddingModel` | string | `Qwen/Qwen3-Embedding-0.6B` | Embedding model. It must be the same for the API and the ingestion job (`EMBEDDING_MODEL`) |
| `env.llmEndpoint` | string | `""` | Endpoint of the LLM provider used by `/ask` (`LLM_ENDPOINT`) |
| `env.llmModel` | string | `""` | Model of the LLM provider used by `/ask` (`LLM_MODEL`) |
| `env.llmApiKey` | object | `{"secret": "", "key": ""}` | API key of the LLM provider. Read from the key `llm-api-key` by default (`LLM_API_KEY`) |
| `env.host` | string | `0.0.0.0` | Address the server listens to. It must be `0.0.0.0` for the service to reach the container (`HOST`) |
| `env.port` | string | `8187` | Port the server listens to. It must match `containerPort` (`PORT`) |
| `env.logLevel` | string | `INFO` | Log level (`LOG_LEVEL`) |
| `resources` | object | `{}` | Resource requests and limits |
| `podSecurityContext` | object | `{"runAsNonRoot": true, "runAsUser": 57439}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/knowledge-api -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
