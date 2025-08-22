import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(express.static(".")); // serve index.html e style.css

app.post("/gerar-dieta", async (req, res) => {
  try {
    const { nome, idade, sexo, peso, altura, atividade, contexto } = req.body;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5", // ou gpt-4o-mini se preferir
        input: `Monte uma dieta detalhada para o paciente ${nome}, ${idade} anos, sexo ${sexo}, ${peso}kg, ${altura}m, atividade: ${atividade}. Contexto: ${contexto}. Inclua gramagens e substituições. Finalize com hidratação e 10 dicas nutricionais.`
      }),
    });

    const data = await response.json();
    res.json({ dieta: data.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao gerar dieta" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
