const shortid = require("shortid");
const urls119 = require("../models/url");

async function handleLongUrl(req,res) {
    const body = req.body;
    console.log(body)
    const shortUrl = shortid.generate();
    await urls119.create({
        redirectUrl:body.url,
        shortUrl
    })
    console.log("Hello");
    res.end(shortUrl);
}

async function handleShortUrl(req,res) {
    const shortId = req.params.shortId;

    const redirectUrl = await urls119.findOneAndUpdate({
        shortUrl:shortId,
        },
        {$push: {visitHistory:{timestamp:Date.now().toPrecision}}
        },  
        {new:true},
    )
    console.log(`Number of visits on the website is : ${redirectUrl.visitHistory.length}`)
    res.redirect(redirectUrl.redirectUrl);
} 

module.exports = {
    handleLongUrl,
    handleShortUrl
}