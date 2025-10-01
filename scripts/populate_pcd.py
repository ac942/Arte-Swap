#!/usr/bin/env python3
import boto3, os

region = os.environ.get('AWS_REGION','us-east-1')
table_name = os.environ.get('DDB_TABLE','SkillClusters')

pcd_sample = {
    "web dev": "web development",
    "web development": "web development",
    "website design": "web development",
    "python programming": "python",
    "python": "python",
    "spanish": "spanish",
    "spanish language": "spanish",
    "guitar": "guitar",
    "playing guitar": "guitar"
}

dynamodb = boto3.resource('dynamodb', region_name=region)
table = dynamodb.Table(table_name)

for phrase, cluster in pcd_sample.items():
    print(f"Putting {phrase} -> {cluster}")
    table.put_item(Item={'phrase': phrase, 'cluster': cluster})
print("Done.")
