require('dotenv').config()
const http = require('http')
const { Server } = require('socket.io')
const app = require('./src/app')
const connectDB = require('./src/db/db')
const cors = require('cors')

connectDB()

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))

const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
  },
})

const onlineDrivers = new Map()

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id)

  socket.on('driverOnline', (driverData) => {
    onlineDrivers.set(socket.id, driverData)
    console.log(`${driverData.name} is online`)
  })

  socket.on('disconnect', () => {
    onlineDrivers.delete(socket.id)
    console.log('Driver disconnected:', socket.id)
  })

  socket.on('bookRide', (rideData) => {
    let nearestDriver = null
    let minDist = Infinity

    for (const [id, driver] of onlineDrivers.entries()) {
      const dist = Math.sqrt(
        (rideData.pickup.lat - driver.lat) ** 2 +
        (rideData.pickup.lon - driver.lon) ** 2
      )
      if (dist < minDist) {
        minDist = dist
        nearestDriver = { socketId: id, ...driver }
      }
    }

    if (nearestDriver) {
      io.to(nearestDriver.socketId).emit('rideRequest', {
        passenger: rideData.passenger,
        pickup: rideData.pickup,
        drop: rideData.drop,
        fare: rideData.fare,
      })
    } else {
      io.to(socket.id).emit('noDriversAvailable')
    }
  })

  socket.on('acceptRide', ({ passengerSocketId, driverInfo }) => {
    io.to(passengerSocketId).emit('rideAccepted', driverInfo)
  })

  socket.on('declineRide', ({ passengerSocketId }) => {
    io.to(passengerSocketId).emit('rideDeclined')
  })
})

server.listen(3000, () => {
  console.log('Server is running on port 3000')
})
