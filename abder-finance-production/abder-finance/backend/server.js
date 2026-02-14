
require('dotenv').config()
const express = require('express')
const http = require('http')
const cors = require('cors')
const { Server } = require('socket.io')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req,res)=>res.json({status:'ok'}))

const server = http.createServer(app)
const io = new Server(server, { cors:{origin:"*"} })

io.on('connection', socket => {
  socket.on('message', msg => {
    io.emit('message', msg)
  })
})

server.listen(process.env.PORT || 5000, () =>
  console.log("Backend running")
)
