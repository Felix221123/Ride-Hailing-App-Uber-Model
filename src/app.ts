import express, { Express, NextFunction, Request, RequestHandler, Response } from "express"
import { Routes } from "./routes.js"


// Builds the Express app shared by the Node server and the Cloudflare Worker.
export const createApp = (middlewares: RequestHandler[] = []): Express => {
    const app = express()
    app.use(express.json())
    middlewares.forEach(middleware => app.use(middleware))

    // register express routes from defined application routes
    Routes.forEach(route => {
        (app as any)[route.method](route.route, async (req: Request, res: Response, next: NextFunction) => {
            try {
                const controllerInstance = new (route.controller as any)();
                const result = await controllerInstance[route.action](req, res, next);

                // Only send a response if the controller doesn't handle it
                if (result !== undefined && result !== null && !res.headersSent) {
                    res.json(result);
                }
            } catch (error) {
                const err = error as Error; // Type assertion
                console.error("Error processing request:", err.message);
                if (!res.headersSent) {
                    res.status(500).json({ message: "Internal server error", error: err.message });
                }
            }
        });
    });

    return app
}
