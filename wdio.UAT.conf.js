const merge = require('deepmerge'); //merge parent wdio.conf file and this conf file
const wdioconf = require('./wdio.conf.js'); //importing wdio.conf.js file

exports.configg = merge(wdioconf.config,           //here config is the property of wdioconf object
    {                                             //we need to export, then only this file
baseUrl: "https://rahulshettyacademyUAT.com",     //is accessible for outside
waitforTimeout: 5000,


    })

