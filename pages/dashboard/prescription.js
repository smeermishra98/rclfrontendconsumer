import React from 'react'
import Prescription from '../../components/Dashboard/Prescription'
import Footer from '../../components/Footer'
import DashboardMenu from '../../components/Dashboard/DashboardMenu'
import Header from '../../components/Header'


function prescription() {
    return (
        <>
            <Header />
            <div className='container  my-3 AIS my-2 d_flex d_JFS'>
                <div className="desktopView">
                    <DashboardMenu />
                </div>
                <Prescription /></div>
            <Footer />
        </>

    )
}

export default prescription