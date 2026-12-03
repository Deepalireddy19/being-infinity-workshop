var user=[
    {
        "name":"Jane Hopper",
        "gender":"female",
        "image":"jane.png"
    },
    {
        "name":"John Buyers",
        "gender":"male",
        "image":"john.png"
    }
]
var curId=0;
function toggleUser(){
    curId=(curId+1)%user.length;
    document.getElementById("name").innerHTML=user[curId].name;
    document.getElementById("gender").innerHTML=user[curId].gender;
    document.getElementById("image").src=user[curId].image;
}
function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var person = data.results[0];
        document.getElementById("name").innerHTML = person.name.first + " " + person.name.last;
        document.getElementById("gender").innerHTML = person.gender;
        document.getElementById("image").src = person.picture.large;
    })
    .catch(function(err){
        console.log(err);
    })
}