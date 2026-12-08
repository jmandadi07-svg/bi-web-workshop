const users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]

var curId = 0;

function toggleUser() {
    if (curId == 0) curId = 1;
    else curId = 0;

    const userImage = document.getElementById("user-image");
    userImage.src = users[curId].image;

    const userName = document.getElementById("user-name");
    userName.innerText = users[curId].name;

    const userGender = document.getElementById("user-gender");
    userGender.innerText = users[curId].gender
}

function randomUser() {
    fetch("https://randomuser.me/api")
        .then(function (res) {
            return res.json()
        })
        .then(function (data) {
            const user = data.results[0];
            const userImage = document.getElementById("user-image");
            userImage.src = data.results[0].picture.medium;


            const userName = document.getElementById("user-name");
            userName.innerText = user.name.first + " " + user.name.last;
            const userGender = document.getElementById("user-gender");
            userGender.innerText = user.gender;
        });
}

