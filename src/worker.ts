import { env } from "cloudflare:workers"
import { httpServerHandler } from "cloudflare:node"
import { NextFunction, Request, Response } from "express"
import { createRequestDataSource, runWithDataSource } from "./data-source.js"
import { createApp } from "./app.js"

interface WorkerEnv {
    HYPERDRIVE: { connectionString: string }
}

const WORKER_PORT = 3000

// Opens a database connection for this request and closes it once the response is done.
const withRequestDataSource = async (req: Request, res: Response, next: NextFunction) => {
    const dataSource = createRequestDataSource((env as unknown as WorkerEnv).HYPERDRIVE.connectionString)

    try {
        await dataSource.initialize()
    } catch (error) {
        return next(error)
    }

    res.on("close", () => {
        dataSource.destroy().catch(error => console.error("Failed to close database connection:", (error as Error).message))
    })

    runWithDataSource(dataSource, next)
}

const app = createApp([withRequestDataSource])

app.listen(WORKER_PORT)
export default httpServerHandler({ port: WORKER_PORT })
