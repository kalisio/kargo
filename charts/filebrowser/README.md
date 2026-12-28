# filebrowser

Deploys [File Browser](https://filebrowser.org/), a web interface to manage the files of a volume. The server runs as a StatefulSet and serves the volume defined by `rootDir`.

## Prerequisites

- A volume holding the files to serve, set in `rootDir`.
- An ingress controller matching `ingress.className`.
- [cert-manager](https://cert-manager.io/), when `global.certIssuer` is set.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/filebrowser -f values.yaml
```

## Configuration

The `pvc` type of `rootDir` only works with an existing claim: set both `rootDir.pvc.existingClaimName` and `rootDir.pvc.existingClaim`.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.subdomain` | string | `""` | Subdomain used to compute the ingress host |
| `global.certIssuer` | string | `""` | cert-manager cluster issuer set on the ingress |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `replicaCount` | integer | `1` | Number of replicas |
| `image.repository` | string | `filebrowser/filebrowser` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `service.enabled` | boolean | `true` | Creates the Kubernetes Service |
| `service.type` | string | `ClusterIP` | Service type |
| `service.port` | integer | `80` | Port exposed by the service |
| `service.annotations` | object | `{}` | Annotations added to the service. Evaluated as a template |
| `ingress.enabled` | boolean | `true` | Creates the ingress |
| `ingress.className` | string | `nginx` | Ingress class |
| `containerPort` | integer | `80` | Port targeted by the service. The container always declares the port `80` |
| `resources` | object | `{}` | Resource requests and limits |
| `rootDir.type` | string | `nfs` | Type of the volume to serve: `pvc`, `hostPath`, `nfs` or `emptyDir` |
| `rootDir.pvc.existingClaimName` | string | `""` | Existing claim to serve when the type is `pvc` |
| `rootDir.hostPath.path` | string | `""` | Host path to serve when the type is `hostPath` |
| `rootDir.nfs.server` | string | `""` | NFS server address when the type is `nfs` |
| `rootDir.nfs.path` | string | `""` | NFS path to serve when the type is `nfs` |
| `db.pvc.enabled` | boolean | `true` | Stores the database in a PersistentVolumeClaim. An `emptyDir` is used otherwise |
| `db.pvc.existingClaim` | string | `""` | When set, the chart does not create the claim of the database. Set `db.pvc.existingClaimName` to the same value |
| `db.pvc.storageClassName` | string | `""` | Storage class of the created claim |
| `db.pvc.accessModes` | list | `["ReadWriteOnce"]` | Access modes of the created claim |
| `db.pvc.size` | string | `10Mi` | Size of the created claim |
| `config.port` | integer | `80` | Port the server listens to |
| `config.baseURL` | string | `""` | Base URL of the server |
| `config.address` | string | `""` | Address the server listens to |
| `config.log` | string | `stdout` | Log output |
| `config.database` | string | `/db/database.db` | Path of the database |
| `config.root` | string | `/srv` | Path of the served files |
| `config.noauth` | boolean | `true` | Disables the authentication |
| `rootDirSubPath` | string | - | Path to serve within the volume. Evaluated as a template |
| `db.pvc.existingClaimName` | string | - | Claim of the database to mount. Defaults to the claim created by the chart |

## Examples

Serve the files of an NFS volume:

```yaml
global:
  subdomain: example.com
rootDir:
  type: nfs
  nfs:
    server: nfs.example.com
    path: /data
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/filebrowser -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

This also deletes the claim holding the database when the chart created it. The served files are not removed.
