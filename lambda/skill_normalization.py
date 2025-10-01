import boto3
import json
import os

dynamodb = boto3.resource('dynamodb', region_name=os.environ.get('AWS_REGION', 'us-east-1'))
table_name = os.environ.get('DDB_TABLE', 'SkillClusters')
table = dynamodb.Table(table_name)

def lambda_handler(event, context):
    # Expect event to be { "skill": "web dev" }
    body = event.get('body')
    if body:
        try:
            payload = json.loads(body)
        except:
            payload = event
    else:
        payload = event

    skill_input = payload.get('skill','').lower().strip()
    if not skill_input:
        return { 'statusCode': 400, 'body': json.dumps({'error':'No skill provided'}) }

    try:
        resp = table.get_item(Key={'phrase': skill_input})
    except Exception as e:
        return { 'statusCode': 500, 'body': json.dumps({'error': str(e)}) }

    if 'Item' in resp:
        return { 'statusCode': 200, 'body': json.dumps({'normalized': resp['Item']['cluster']}) }
    else:
        # fallback: return input as-is
        return { 'statusCode': 200, 'body': json.dumps({'normalized': skill_input, 'note':'fallback'}) }
