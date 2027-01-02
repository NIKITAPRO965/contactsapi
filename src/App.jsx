
import './App.css'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContacts } from './redux/contactSlice'

import ContactFrom from './components/ContactForm/ContactFrom'
import ContactList from './components/ContactList/ContactList'
import SearchBox from './components/SearchBox/SearchBox'


function App() {

  
 const dispatch = useDispatch()
 useEffect(()=>{
  dispatch(fetchContacts())
 }, [dispatch])
  return (
    <>
    <ContactFrom />
    <SearchBox />
    <ContactList />
    
    </>
  )
}

export default App
