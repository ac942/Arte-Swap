Windows Deployment Quick Steps:
1. Ensure AWS CLI configured: aws configure
2. Create DynamoDB table:
   (see create_dynamodb command)
3. Run: python scripts/populate_pcd.py
4. Create Lambda using deploy/create_lambda.txt (edit ROLE_ARN)
5. Create SNS topic if needed
6. Start backend: cd backend && npm install && node index.js
7. Start frontend: cd frontend && npm install && npm start
