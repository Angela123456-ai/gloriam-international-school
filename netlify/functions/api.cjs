const serverless = require('serverless-http')
const { app, initializeApp } = require('../../backend/server')

const handler = serverless(app)

exports.handler = async (event, context) => {
  await initializeApp()
  return handler(event, context)
}
