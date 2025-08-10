import { useRouter } from 'next/router';
import { useEffect } from 'react';
import AppLayout from '../../../layout/appLayout'
import { emailUnsubscribe } from '../../../src/slice/newsletter';
import { store } from '../../../src/store';  
function Unsubscribe() {
    const router = useRouter()

    useEffect(()=>{
        let citiesPayLoad = ''
        if(router?.query?.id){
         citiesPayLoad = store.dispatch(emailUnsubscribe(router?.query?.id));
        }

    },[router?.query?.id])
  return (
    <AppLayout>
        <div className='container'>
      <div className="unsubScribe">
        <h1>
          {' '}
          You have successfully unsubscribed to Redcliffe Labs Newsletter!
        </h1>
      </div>
      </div>
    </AppLayout>
  )
}
export default Unsubscribe
