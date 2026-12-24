# Inventory API - CSC418 Final Lab Exam

**Name:** Areej Fatima
**Registration No:** SP23-BSE-041
**Section:** A

A simple Inventory API built with Node.js and Express, deployed to AWS EC2 with Jenkins and monitored with Prometheus. All three questions use this one application.

## Question 1: Application and containerization

| Part | Files |
| --- | --- |
| (a), (b) Endpoints | [app.js](app.js), [server.js](server.js), [stock.js](stock.js) |
| (c) Tests | [test/stock.test.js](test/stock.test.js) |
| (d) Docker | [Dockerfile](Dockerfile), [.dockerignore](.dockerignore) |
| (e) Package files | [package.json](package.json), [package-lock.json](package-lock.json) |

## Question 2: CI/CD and cloud deployment

| Part | Files |
| --- | --- |
| (a) GitHub Actions | [.github/workflows/ci.yml](.github/workflows/ci.yml) |
| (b) EC2 setup | [setup-ec2.sh](setup-ec2.sh) |
| (c), (d) Jenkins pipeline | [Jenkinsfile](Jenkinsfile) |

## Question 3: Automation and monitoring

| Part | Files |
| --- | --- |
| (a) Ansible playbook | [ansible/playbook.yml](ansible/playbook.yml), [ansible/inventory.ini](ansible/inventory.ini) |
| (b) Metrics endpoint | `/metrics` in [app.js](app.js) |
| (c) Prometheus targets | [ansible/files/prometheus.yml](ansible/files/prometheus.yml) |
| (d) AppDown alert | [ansible/files/alert_rules.yml](ansible/files/alert_rules.yml) |

## Run locally

```
npm install
npm test
docker build -t inventory-api .
docker run -d --name inventory-api -p 3000:3000 inventory-api
```

| Endpoint | Purpose |
| --- | --- |
| `GET /health` | Shows that the application is running |
| `POST /stock` | Returns quantity minus sold, or HTTP 400 for invalid input |
| `GET /metrics` | Application metrics for Prometheus |
