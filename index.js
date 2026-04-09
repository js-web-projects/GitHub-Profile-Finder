
const input = document.querySelector("input");
const name = document.getElementById("name")
const username = document.getElementById("username")
const date = document.getElementById("date")
const photo = document.getElementById("profile_pic")
const bio = document.querySelector("#bio p")
const repos = document.querySelector("#repos h1")
const followers = document.querySelector("#followers h1")
const following = document.querySelector("#following h1")
const company = document.getElementById("company")
const location1 = document.getElementById("location")
const website = document.getElementById("website")
const twitter = document.getElementById("twitter")

document.addEventListener("keydown",
    async function(event){
        if (event.key === "Enter"){
            let response = await fetch(`https://api.github.com/users/${input.value}`)
            let data = await response.json();
            console.log(data)
            name.innerHTML = data.name;
            username.innerHTML = data.login;
            let dateofcreation = new Date(data.created_at)
            date.innerHTML = dateofcreation.toLocaleDateString("en-US");
            photo.src = `${data.avatar_url}`;
            if(data.bio){
                bio.innerHTML = data.bio;
            }
            else{
                bio.innerHTML = "no bio"
            }
            repos.innerHTML = data.public_repos
            followers.innerHTML = data.followers
            following.innerHTML = data.following
            if(data.company){
                company.innerHTML = `<i class="fa-solid fa-building"></i>${data.company}`
            }
            else{
                company.innerHTML = "<i class=\"fa-solid fa-building\"></i>none"
            }

            if(data.location1){
                location1.innerHTML = `<i class="fa-solid fa-location-arrow"></i>${data.location}`
            }
            else{
                location1.innerHTML = "<i class=\"fa-solid fa-location-arrow\"></i>none"
            }

            if(data.website){
                website.innerHTML = `<i class="fa-solid fa-link"></i>${data.website}`
            }
            else{
                website.innerHTML = "<i class=\"fa-solid fa-link\"></i>none"
            }

            if(data.twitter){
                twitter.innerHTML = `<i class="fa-brands fa-x-twitter"></i>${data.twitter}`
            }
            else{
                twitter.innerHTML = "<i class=\"fa-brands fa-x-twitter\"></i>none"
            }
            

        }
    }
)