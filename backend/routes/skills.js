const express = require('express');
const router = express.Router();
const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');

AWS.config.update({region: process.env.AWS_REGION || 'us-east-1'});
const ddb = new AWS.DynamoDB.DocumentClient();
const SNS = new AWS.SNS();

const TABLE = process.env.DDB_TABLE || 'SkillClusters';
const SNS_TOPIC_ARN = process.env.SNS_TOPIC_ARN || '';

router.post('/postSkill', async (req, res) => {
  // body: { userId, skillsOffered: [], skillsWanted: [] }
  const { userId, skillsOffered, skillsWanted } = req.body;
  if (!userId) return res.status(400).json({ error: 'Missing userId' });

  // create user skill record in a different table in production; here we just echo
  const item = {
    id: uuidv4(),
    userId,
    skillsOffered: skillsOffered || [],
    skillsWanted: skillsWanted || []
  };
  // For demo, publish to SNS to simulate notification/matching pipeline
  if (SNS_TOPIC_ARN) {
    try {
      await SNS.publish({
        TopicArn: SNS_TOPIC_ARN,
        Message: JSON.stringify({ action: 'newSkillPosted', item })
      }).promise();
    } catch (err) {
      console.error('SNS publish error', err);
    }
  }
  res.json({ message: 'Skill posted', item });
});

module.exports = router;
