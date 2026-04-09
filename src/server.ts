import fastify from "fastify";
import cors from "@fastify/cors";;

const app = fastify();

const start = async () => {
    await app.register(cors);

    try {
        await app.listen({ port : 3001 })
    } catch (err) {
        process.exit(1);
    }
} 

start()