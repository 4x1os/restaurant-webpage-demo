import instagramImg from '../assets/instagram.png';
import coverImg from '../assets/pexels-rafs-6163024.jpg';
import twitterImg from '../assets/twitter-165.png'

const content = document.querySelector("#content")

export function loadMainPage() {
    const mainpage = document.createElement("div")
    mainpage.classList.add('main-page')
    const mainContent = document.createElement("div")
    mainContent.classList.add('main-content')
    const sidebar = document.createElement("div")
    sidebar.classList.add('sidebar')

    // main content
    const mainText = document.createElement("div")
    mainText.classList.add('lead-text')
    
    const headerMain = document.createElement("h1")
    headerMain.textContent = "The best Chinese food in Antarctica"

    const flavorText = document.createElement('p')
    flavorText.textContent = `Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Perspiciatis possimus ad est doloremque sequi harum nobis dolore
        , nesciunt optio quo vero sapiente explicabo, reiciendis unde 
        excepturi. Cum eveniet repudiandae ut?`
    mainText.append(headerMain)
    mainText.append(flavorText)

    const imageSection = document.createElement("div")
    imageSection.classList.add('image')

    const imageVisual = document.createElement('img')
    imageVisual.src = coverImg
    imageVisual.style.width = '300px'

    const caption = document.createElement('p')
    caption.textContent = '@Parcerografo on Pexels'

    imageSection.append(imageVisual)
    imageSection.append(caption)

    const infoSection = document.createElement("div")
    infoSection.classList.add("info")
    const hoursSection = document.createElement("div")
    hoursSection.classList.add("hours")
        
    const SundaySection = document.createElement("p")
    const SundayBold = document.createElement("strong")
    SundayBold.textContent = "Sunday - 12:00AM - 3:00 AM"
    SundaySection.append(SundayBold)

    const MondaySection = document.createElement("p")
    const MondayBold = document.createElement("strong")
    MondayBold.textContent = "Monday - 1:00 AM to 3:00 AM"
    MondaySection.append(MondayBold)

    const TuesdaySection = document.createElement("p")
    const TuesdayBold = document.createElement("strong")
    TuesdayBold.textContent = "Tuesday - Closed"
    TuesdaySection.append(TuesdayBold)

    const WednesdaySection = document.createElement("p")
    const WednesdayBold = document.createElement("strong")
    WednesdayBold.textContent = "Wednesday - Closed"
    WednesdaySection.append(WednesdayBold)

    const ThursdaySection = document.createElement("p")
    const ThursdayBold = document.createElement("strong")
    ThursdayBold.textContent = "Thursday - Closed"
    ThursdaySection.append(ThursdayBold)

    const FridaySection = document.createElement("p")
    const FridayBold = document.createElement("strong")
    FridayBold.textContent = "Friday - 6:01 AM to 6:02 AM"
    FridaySection.append(FridayBold)

    const SaturdaySection = document.createElement("p")
    const SaturdayBold = document.createElement("strong")
    SaturdayBold.textContent = "Saturday - 24 hours"
    SaturdaySection.append(SaturdayBold)

    hoursSection.append(MondaySection)
    hoursSection.append(TuesdaySection)
    hoursSection.append(WednesdaySection)
    hoursSection.append(ThursdaySection)
    hoursSection.append(FridaySection)
    hoursSection.append(SaturdaySection)
    hoursSection.append(SundaySection)

    infoSection.append(hoursSection)

    const reservation = document.createElement("div")
    reservation.classList.add('reservation')

    const reservationHeader = document.createElement('h1')
    reservationHeader.textContent = "Need a reservation?"

    const reservationButton = document.createElement('button')
    reservationButton.textContent = 'Contact Us'

    reservation.append(reservationHeader)
    reservation.append(reservationButton)

    infoSection.append(hoursSection)
    infoSection.append(reservation)

    mainContent.append(mainText)
    mainContent.append(imageSection)
    mainContent.append(infoSection)

    mainpage.append(mainContent)
    // sidebar

    const socialSection = document.createElement("socials")
    socialSection.classList.add('socials')

    const socialHeader = document.createElement('h1')
    socialHeader.textContent = 'Follow Us'
    socialSection.append(socialHeader)

    const instagramImage = document.createElement('img')
    instagramImage.src = instagramImg
    instagramImage.style.width = '100px'
    socialSection.append(instagramImage)

    const twitterImage = document.createElement('img')
    twitterImage.src = twitterImg
    twitterImage.style.width = '100px'
    socialSection.append(twitterImage)

    const dealsSection = document.createElement("deals")
    dealsSection.classList.add('deals')

    const dealsHeader = document.createElement('h1')
    dealsHeader.textContent = 'Weekly Deals'
    dealsSection.append(dealsHeader)
    
    const dealsTextLead = document.createElement('p')
    dealsTextLead.textContent = 'HAPPY HOUR: $24.99/drink'
    dealsSection.append(dealsTextLead)
    
    const dealsText = document.createElement('p')
    dealsText.textContent = `BOGO deal: Buy one meal 
        for twice the price, get the second one free!`
    dealsSection.append(dealsText)

    sidebar.append(socialSection)
    sidebar.append(dealsSection)


    mainpage.append(sidebar)

    content.append(mainpage)
};