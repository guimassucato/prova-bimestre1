import fastify from "fastify";
import cors from "@fastify/cors";
import { viagemRoutes } from "./routes";

const app = fastify();

const start = async () => {
    await app.register(cors, {
        origin: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
    await app.register(viagemRoutes)

    try {
        await app.listen({ host: "0.0.0.0", port: 3333 })
    } catch (err) {
        app.log.error(err)
        process.exit(1);
    }
}

start();