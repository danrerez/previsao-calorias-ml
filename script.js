async function treinarEPrever() {
  // Pegando elementos da tela
  const textoStatus = document.getElementById("status");
  const textoResultado = document.getElementById("resultado");

  // Pegando valor digitado pelo usuário
  const minutosDigitados = Number(document.getElementById("minutos").value);

  textoStatus.innerText = "Status: Treinando a IA...";

  // =========================
  // 1. CRIAR O MODELO (neurônio)
  // =========================
  const modelo = tf.sequential();
  modelo.add(
    tf.layers.dense({
      units: 1,
      inputShape: [1],
    }),
  );

  // =========================
  // 2. COMPILAR O MODELO
  // =========================
  modelo.compile({
    loss: "meanSquaredError",
    optimizer: tf.train.sgd(0.0001), // Substitui o 'sgd' padrão por um com taxa menor
  });

  // =========================
  // 3. DADOS DE TREINO
  // X = minutos de exercício
  // Y = calorias queimadas (proporção de 10 calorias por minuto)
  // =========================
  const dadosEntrada = tf.tensor2d([10, 20, 30, 40], [4, 1]);
  const dadosSaida = tf.tensor2d([100, 200, 300, 400], [4, 1]);

  // =========================
  // 4. TREINAMENTO
  // A IA aprende com os dados
  // =========================
  await modelo.fit(dadosEntrada, dadosSaida, {
    epochs: 200,
  });

  textoStatus.innerText = "Status: IA treinada!";

  // =========================
  // 5. PREVISÃO
  // =========================
  const previsao = modelo.predict(tf.tensor2d([minutosDigitados], [1, 1]));

  // Convertendo resultado para número
  const valorPrevisto = previsao.dataSync()[0];

  // Mostrando resultado na tela
  textoResultado.innerText =
    "Calorias Previstas: " + Math.round(valorPrevisto) + " kcal";
}
