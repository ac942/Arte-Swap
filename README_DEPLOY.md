# Arte Swaps – AWS Deployment Guide

This document provides step-by-step instructions to deploy the Arte Swaps Skill Normalization Application on AWS using DynamoDB, Lambda, and API Gateway.

---

## Prerequisites

- AWS account with permissions for DynamoDB, Lambda, IAM, and API Gateway
- AWS CLI installed and configured (`aws configure`)
- Python 3.9+
- Node.js (LTS)

---

## Step 1: Create DynamoDB Table

```bash
aws dynamodb create-table   --table-name SkillClusters   --attribute-definitions AttributeName=phrase,AttributeType=S   --key-schema AttributeName=phrase,KeyType=HASH   --billing-mode PAY_PER_REQUEST
```

---

## Step 2: Populate Phrase Clustering Dataset (PCD)

```bash
python3 scripts/populate_pcd.py
```

---

## Step 3: Package and Deploy Lambda

1. **Zip the Lambda function**
   ```bash
   cd lambda
   zip function.zip skill_normalization.py
   ```

2. **Create IAM Role**
   ```bash
   aws iam create-role      --role-name LambdaDynamoDBRole      --assume-role-policy-document file://trust-policy.json
   ```

3. **Attach DynamoDB Read Policy**
   ```bash
   aws iam attach-role-policy      --role-name LambdaDynamoDBRole      --policy-arn arn:aws:iam::aws:policy/AmazonDynamoDBReadOnlyAccess
   ```

4. **Deploy Lambda**
   ```bash
   aws lambda create-function      --function-name SkillNormalization      --runtime python3.9      --role arn:aws:iam::<account-id>:role/LambdaDynamoDBRole      --handler skill_normalization.lambda_handler      --zip-file fileb://function.zip
   ```

---

## Step 4: Set Up API Gateway

1. Create REST API  
2. Add resource `/skills`  
3. Add POST method and link to Lambda  
4. Deploy API with stage `dev`  

---

## Step 5: Test API

```bash
curl -X POST https://<api-id>.execute-api.<region>.amazonaws.com/dev/skills   -H "Content-Type: application/json"   -d '{"skill": "web dev"}'
```

Expected response:

```json
{ "normalized_skill": "web development" }
```

---

## Next Steps

- Integrate with frontend  
- Add authentication (Cognito or IAM)  
- Configure scaling options  
