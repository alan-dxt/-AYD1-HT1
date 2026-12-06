import express, { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;


app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({
        mensaje: "Api working"
    });
});

app.get("/info", (_req: Request, res: Response) => {
    res.status(200).json({
        nombre: "Allan Xocop",
        cancion: "Zzyzx rd",
    });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

//npx tsx src/index.ts