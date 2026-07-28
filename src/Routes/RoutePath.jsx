import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Home/Home'
import Services from '../Service/Services'
import About from '../About/About'
import Contect from '../Contact/Contect'

export default function RoutePath() {
    return (
        <div>
                <Route path='/' element={<Home />} />
                <Route path='/About' element={<About />} />
                <Route path='/Service' element={<Services />} />
                <Route path='/Contact' element={<Contect />} />
        </div>
    )
}
