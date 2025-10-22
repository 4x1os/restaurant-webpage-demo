const content = document.querySelector("#content")

export function loadPage() {
    const menupage = document.createElement("div")
    menupage.classList.add("menupage")

    const mains = document.createElement("div")
    mains.classList.add("mains")
        const mainsHeader = document.createElement("h1")
        mainsHeader.textContent = 'Mains'
        mains.append(mainsHeader)

        const mainsContainer = document.createElement('div')
        mainsContainer.classList.add('container')
            const mainsCard1 = document.createElement('div')
            mainsCard1.classList.add('card')
            const mainsCardHeader1 = document.createElement('h2')
            mainsCardHeader1.textContent = 'Bacon Burger'
            const mainsCardPrice1 = document.createElement('p')
            mainsCardPrice1.textContent = '$45.99'
            const mainsCardDescription1 = document.createElement('p')
            mainsCardDescription1.textContent = 'Made with real Bacon'
            mainsCard1.append(mainsCardHeader1)
            mainsCard1.append(mainsCardPrice1)
            mainsCard1.append(mainsCardDescription1)

            const mainsCard2 = document.createElement('div')
            mainsCard2.classList.add('card')
            const mainsCardHeader2 = document.createElement('h2')
            mainsCardHeader2.textContent = 'Thailand Burger'
            const mainsCardPrice2 = document.createElement('p')
            mainsCardPrice2.textContent = '$97.99'
            const mainsCardDescription2 = document.createElement('p')
            mainsCardDescription2.textContent = 'Made with real Thailand'
            mainsCard2.append(mainsCardHeader2)
            mainsCard2.append(mainsCardPrice2)
            mainsCard2.append(mainsCardDescription2)

            const mainsCard3 = document.createElement('div')
            mainsCard3.classList.add('card')
            const mainsCardHeader3 = document.createElement('h2')
            mainsCardHeader3.textContent = 'Fried Rice'
            const mainsCardPrice3 = document.createElement('p')
            mainsCardPrice3.textContent = '$57.99'
            const mainsCardDescription3 = document.createElement('p')
            mainsCardDescription3.textContent = 'Contains: Rice'
            mainsCard3.append(mainsCardHeader3)
            mainsCard3.append(mainsCardPrice3)
            mainsCard3.append(mainsCardDescription3)

            mainsContainer.append(mainsCard1)
            mainsContainer.append(mainsCard2)
            mainsContainer.append(mainsCard3)
        mains.append(mainsContainer)
    menupage.append(mains)

    const drinks = document.createElement("div")
    drinks.classList.add("drinks")
        const drinksHeader = document.createElement("h1")
        drinksHeader.textContent = 'Drinks'
        drinks.append(drinksHeader)

        const drinksContainer = document.createElement('div')
        drinksContainer.classList.add('container')
            const drinksCard1 = document.createElement('div')
            drinksCard1.classList.add('card')
            const drinksCardHeader1 = document.createElement('h2')
            drinksCardHeader1.textContent = 'Pina Colada'
            const drinksCardPrice1 = document.createElement('p')
            drinksCardPrice1.textContent = '$14.99'
            const drinksCardDescription1 = document.createElement('p')
            drinksCardDescription1.textContent = 'Alcohol costs extra'
            drinksCard1.append(drinksCardHeader1)
            drinksCard1.append(drinksCardPrice1)
            drinksCard1.append(drinksCardDescription1)

            const drinksCard2 = document.createElement('div')
            drinksCard2.classList.add('card')
            const drinksCardHeader2 = document.createElement('h2')
            drinksCardHeader2.textContent = 'Water'
            const drinksCardPrice2 = document.createElement('p')
            drinksCardPrice2.textContent = '$107.99'
            const drinksCardDescription2 = document.createElement('p')
            drinksCardDescription2.textContent = 'Bottle sold separately. Not thawed'
            drinksCard2.append(drinksCardHeader2)
            drinksCard2.append(drinksCardPrice2)
            drinksCard2.append(drinksCardDescription2)

            const drinksCard3 = document.createElement('div')
            drinksCard3.classList.add('card')
            const drinksCardHeader3 = document.createElement('h2')
            drinksCardHeader3.textContent = 'Celcius'
            const drinksCardPrice3 = document.createElement('p')
            drinksCardPrice3.textContent = '$25.99'
            const drinksCardDescription3 = document.createElement('p')
            drinksCardDescription3.textContent = 'Will kill you'
            drinksCard3.append(drinksCardHeader3)
            drinksCard3.append(drinksCardPrice3)
            drinksCard3.append(drinksCardDescription3)

            drinksContainer.append(drinksCard1)
            drinksContainer.append(drinksCard2)
            drinksContainer.append(drinksCard3)
        drinks.append(drinksContainer)
    menupage.append(drinks)
    content.append(menupage)
}