
const ulEle = document.querySelector(".user-name")
const details = document.querySelector('.details')
const modelBox = document.querySelector('model-box')

function fetchingData(url) {



let fetchingData = new XMLHttpRequest()
fetchingData.addEventListener("readystatechange" , () => {
    if(fetchingData.readyState === 4 && fetchingData.status === 200){
        let data = JSON.parse(fetchingData.responseText)
        // console.log(data);
        data.forEach(element => {
            let list = document.createElement('li')
            list.classList.add('list')
            list.textContent = element['name']
            ulEle.appendChild(list)
            ulEle.addEventListener('click', function (e) {
                modelBox.style.display = 'flex'
                if(e.target.textContent === element['name']){
                    // console.log('hello');
                    details.innerHTML = `
                        <h1> ${element['name']} </h1>
                        <p>${element['id']}</p>
                        <p>${element['username']}</p>
                        <p>${element['email']}</p>`
                    
                    

                }
            })
        });
    }
})

fetchingData.open('GET' , url)
fetchingData.send()


}

fetchingData("https://jsonplaceholder.typicode.com/users")
