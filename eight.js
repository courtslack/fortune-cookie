(async () => {
    const { getFortune } = require('./getFortune') //gets text from fortunes.json

    const message = getFortune() //random text for fortune

    console.log(message)

})();