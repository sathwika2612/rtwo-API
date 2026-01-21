const axios = require("axios");

const URL = "http://localhost:8000/docs#/Users/create_user_api_v1_users__post";

axios.get(URL).then((data) => { return data }).then((data) => { console.log(data) }).catch((error) => {
    console.log(error)
})