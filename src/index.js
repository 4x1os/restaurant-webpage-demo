import './styles.css';
import { loadMainPage } from './homepage';
import { loadPage } from './menupage';
import { loadContactPage } from './contactpage';

const contentSection = document.querySelector('#content')
const buttonMain = document.querySelector('#home')
const buttonMenu = document.querySelector('#menu')
const buttonContact = document.querySelector('#contact')

function clearPage(){
    while (contentSection.firstChild){
        contentSection.removeChild(contentSection.lastChild)
    }
}

buttonMain.addEventListener('click',()=>{
    clearPage()
    loadMainPage()
});

buttonMenu.addEventListener('click',()=>{
    clearPage()
    loadPage()
});

buttonContact.addEventListener('click',()=>{
    clearPage()
    loadContactPage()
})

loadMainPage()