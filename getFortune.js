const fortunes = require('./fortunes.json') // gets array of text

function getFortune() {
    const random = fortunes[Math.floor(Math.random() * fortunes.length)]
    return random
}

module.exports = { getFortune } //makes into module to like share data and stuff