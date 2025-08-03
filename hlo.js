const express = require('express')
const app = express()
const port = 3000
// app.get defines how your app responds to a particular HTTP request (a route).

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/jatts', (req, res) => {
  res.send('Hello jatts!')
})

// app.listen starts your server, making it available to receive requests.
// The app.listen() function in Express is called only once, typically at the end of your main file. Its job is
//  to start the server and have it begin listening for incoming connections on the specified port.

// After app.listen() runs, the server stays running and keeps 
// listening for requests (such as those you define with app.get(), app.post(), etc.). You don't need 
// to (and shouldn't) call listen() multiple times in the same app.
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
