module.exports = async function handler(req, res) {
  try {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const data = await response.json();
    const name = data.name.charAt(0).toUpperCase() + data.name.slice(1);
    res.setHeader("Content-Type", "text/plain");
    res.status(200).send(name);
  } catch (error) {
    res.status(500).send("Erro ao buscar Pokémon");
  }
}
