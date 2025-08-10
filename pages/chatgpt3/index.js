import React from 'react'
import Header from '../../components/Header'
import Chatgpt3 from '../../components/Chatgpt3'

function index() {

  return (
    <>
      <Header />
      <div className='container mx_auto'>
        <Chatgpt3 />
      </div>
    </>
  );
}

export default index;
