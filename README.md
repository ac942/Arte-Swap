# Arte Swaps – Local Development Guide

Arte Swaps is a cloud-based platform where people can trade skills with each other instead of money.
This guide explains how to set up the project locally on your machine for development.

---

## Prerequisites

- Node.js (LTS)
- Python 3.9+
- Git
- AWS CLI installed and configured (`aws configure`)

---

## Quick Local Steps (Mac)

1. **Install dependencies**  
   - Install [Node.js](https://nodejs.org/), [Python](https://www.python.org/downloads/), [Git](https://git-scm.com/), and [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html).  

2. **Configure AWS CLI**  
   ```bash
   aws configure
   ```

3. **Create DynamoDB table**  
   ```bash
   aws dynamodb create-table      --table-name SkillClusters      --attribute-definitions AttributeName=phrase,AttributeType=S      --key-schema AttributeName=phrase,KeyType=HASH      --billing-mode PAY_PER_REQUEST
   ```

4. **Populate sample Phrase Clustering Dataset (PCD)**  
   ```bash
   python3 scripts/populate_pcd.py
   ```

5. **Deploy Lambda** (via AWS Console or CLI)  
   Ensure Lambda has permissions to read from DynamoDB.

6. **Start backend locally**  
   ```bash
   cd backend
   npm install
   node index.js
   ```

7. **Start frontend locally**  
   ```bash
   cd frontend
   npm install
   npm start
   ```

---

## Notes

- Use AWS free tier services to avoid extra costs.  
- For Windows setup, replace `python3` with `python` in commands.  
