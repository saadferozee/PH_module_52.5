const express = require('express')
const cors = require('cors')
const doctors = require('./Doctors.json')
const app = express()
const port = 3000

app.use(cors())

app.get('/', (req, res) => {
    res.send('Hello World')
})
app.get('/doctors', (req, res) => {
    res.send(doctors)
})
app.get('/doctors/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const doctor = doctors.find(doctor => doctor.doctorId === id) || {}
    res.send(doctor)
})

app.listen(port, () => {
    console.log(`Example app listening on the port ${port}`)
})