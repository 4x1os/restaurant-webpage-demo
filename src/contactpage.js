const content = document.querySelector("#content")

export function loadContactPage() {
    const contactSection = document.createElement('div')
    contactSection.classList.add('contact')
    
    const emailHeader = document.createElement('h1')
    emailHeader.textContent = 'email:'

    const emailText = document.createElement('p')
    emailText.textContent = 'thisisnotarealemail@gmail.com'

    const phoneHeader = document.createElement('h1')
    phoneHeader.textContent = 'phone number:'

    const phoneText = document.createElement('p')
    phoneText.textContent = '(123)-456-7890'

    const locationHeader = document.createElement('h1')
    locationHeader.textContent = 'location: '
    
    const locationText = document.createElement('p')
    locationText.textContent = 'somewhere, Nevada, United States, 102939'

    const questionHeader = document.createElement('h1')
    questionHeader.textContent = 'Questions?'

    const questionText = document.createElement('p')
    questionText.textContent = `ask somewhere else as i am 
                gradually losing my patience transcribing 
                html to javascript`

    contactSection.append(emailHeader)
    contactSection.append(emailText)
    contactSection.append(phoneHeader)
    contactSection.append(phoneText)
    contactSection.append(locationHeader)
    contactSection.append(locationText)
    contactSection.append(questionHeader)
    contactSection.append(questionText)

    content.append(contactSection)
}