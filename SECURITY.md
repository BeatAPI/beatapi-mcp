# Security Policy

## Supported Versions

| Version | Supported |
| --- | :---: |
| `3.x` | ✅ |

## Reporting a Vulnerability

Please do not open public GitHub issues for security vulnerabilities or leaked credentials.
Email **security@beatapi.io** with reproduction details and we will respond promptly.

## Security Practices

- API keys (`BEATAPI_API_KEY`) are read only from environment variables or request `Authorization` headers and are never logged or written to disk.
- The Docker image runs as the unprivileged `node` user.
- npm releases are published from GitHub Actions with SLSA provenance (`--provenance`).
