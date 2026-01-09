import express from 'express'
import cors from 'cors'
import websocket from './server.js'

const app = express()
app.use(cors())
app.use(express.json())

const server = app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

websocket(server);