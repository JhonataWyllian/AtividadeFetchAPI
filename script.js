function atualizarRelogio() {
  const agora = new Date();
  const horas = String(agora.getHours()).padStart(2, '0');
  const minutos = String(agora.getMinutes()).padStart(2, '0');
  const segundos = String(agora.getSeconds()).padStart(2, '0');

  document.getElementById('relogio').textContent = `${horas}:${minutos}:${segundos}`;
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

const urlAPI = 'https://api.open-meteo.com/v1/forecast?latitude=-22.9056&longitude=-47.0608&current_weather=true';

function buscarTemperatura() {
  fetch(urlAPI)
    .then(resposta => resposta.json())
    .then(dados => {
      const temp = dados.current_weather.temperature;
      document.getElementById('temperatura').textContent = `Temperatura atual: ${temp}°C`;
    })
    .catch(erro => {
      console.error('Erro ao buscar clima:', erro);
      document.getElementById('temperatura').textContent = 'Erro ao carregar temperatura';
    });
}
buscarTemperatura();