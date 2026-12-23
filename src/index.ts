import 'dotenv/config'
import { AppDataSource } from "./data-source.js"
import { createApp } from "./app.js"
import config from './config/config.js'

AppDataSource.initialize().then(async () => {

    const app = createApp()

    // defining the port
    const port = config.server.port || 5500

    // using the listen callback func to log out port definition
    app.listen(port, () => {
        console.log(`app is running at http://localhost:${port}`)
    })


}).catch(error => console.log(error))
