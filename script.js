let container = document.getElementById('container')
const img = ['https://sushiosaka.az/uploads/012996a904223d3dc0dfd7d0-801cabbf-960.webp', 'https://sushiosaka.az/uploads/634a3c50d85f0cf41c3579f9-71a77c63-960.webp', 'https://sushiosaka.az/uploads/43075ff3bafb6a9a5498189d-45c64c0e-960.webp', 'https://sushiosaka.az/uploads/faa93129fc9d00c99349afbd-41d16c7c-960.webp', 'https://sushiosaka.az/assets/img/philadelphia-640.webp', 'https://sushiosaka.az/assets/img/dragon-640.webp', 'https://sushiosaka.az/assets/img/f7d69ee3fe40accbb13dfe75-640.webp', 'https://sushiosaka.az/assets/img/595a2ba464b3fc56192b6360-640.webp']
const mehsul = ['Osaka Set 3', 'Big Set', 'Black & White Set', 'Sakura Set', 'Philadelphia Roll', 'Red Dragon Roll', 'Dragon Roll', 'Hot Salmon Roll']
const miqdar = ['~ 5 people', '~ 8 people', '~ 4 people', '~ 2 people', '~ 1 people', '~ 1 people', '~ 1 people', '~ 1 people']
const melumat = ['Crunch roll with shrimp, California hot roll, baked cheese roll with salmon,', 'Philadelphia roll, California roll, baked cheese roll, crunch roll with salmon,', 'Grilled Philadelphia roll, black Bonita roll, Alaska roll with shrimp, black roll', 'Cheese roll with salmon, hot roll with crab, baked roll with chicken', '', '', '', '']
const gift = ['Gift: Fries', 'Gift: Fries', 'Gift: Edamame', '', '', '', '', '']
const qiymet = ['36.00 ₼', '64.00 ₼', '37.00 ₼', '20.00 ₼', '10.00 ₼', '11.00 ₼', '12.00 ₼', '10.00 ₼']

let html = '';

for (let i = 0; i < mehsul.length; i++) {
    html += `
        <div class="card">
            <img src="${img[i]}">
            <div class="umumi">
                <h2>${mehsul[i]}</h2>
                <h5>${miqdar[i]}</h5>
                <p>${melumat[i]}</p>
                <p class="gift">${gift[i]}</p>
                <div class="price">
                    <h2>${qiymet[i]}</h2>
                    <a href="">+ADD</a>
                </div>
            </div>
        </div>
    `;
}

container.innerHTML = `<div class="cards">${html}</div>`;