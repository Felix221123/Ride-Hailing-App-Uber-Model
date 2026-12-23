import "reflect-metadata"
import { AsyncLocalStorage } from "node:async_hooks"
import { DataSource } from "typeorm"
import config from "./config/config.js"
import { User } from "./entity/User.js"
import { Admin } from "./entity/Admin.js"
import { Driver } from "./entity/Driver.js"
import { Customer } from "./entity/Customer.js"
import { Ride } from "./entity/Ride.js"
import { Payment } from "./entity/Payment.js"
import { Vehicle } from "./entity/Vehicle.js"


const entities = [User , Admin , Driver , Customer , Ride , Payment , Vehicle]

// Long-lived connection used by the Node server and the TypeORM CLI.
const defaultDataSource = new DataSource({
    type: "postgres",
    host: config.server.databaseConfig.host,
    port: config.server.databaseConfig.port,
    username: config.server.databaseConfig.user,
    password: config.server.databaseConfig.password,
    database: config.server.databaseConfig.database,
    synchronize: false,
    logging: false,
    entities,
    migrations: ["src/migration/**/*.ts"],
    subscribers: [],
    // Local databases (e.g. Docker) have no TLS; hosted ones do.
    ssl: process.env.DB_SSL === "false" ? false : { rejectUnauthorized: false },
});

// Workers can't share a socket between requests, so each request gets its own
// connection. Hyperdrive pools the real database connections behind it.
export const createRequestDataSource = (connectionString: string): DataSource =>
    new DataSource({
        type: "postgres",
        url: connectionString,
        synchronize: false,
        logging: false,
        entities,
        migrations: [],
        extra: { max: 1 },
    })

const requestDataSource = new AsyncLocalStorage<DataSource>()

export const runWithDataSource = <T>(dataSource: DataSource, callback: () => T): T =>
    requestDataSource.run(dataSource, callback)

// Code keeps calling AppDataSource as before; inside a Worker request it resolves
// to that request's connection, everywhere else to the default one.
export const AppDataSource = new Proxy(defaultDataSource, {
    get(target, property) {
        const dataSource = requestDataSource.getStore() ?? target
        const value = Reflect.get(dataSource, property, dataSource)
        return typeof value === "function" ? value.bind(dataSource) : value
    },
})
