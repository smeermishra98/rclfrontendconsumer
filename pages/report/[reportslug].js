import React from "react";
// import * as styles from "../../pages/lp7/lp7.module.css";
// import Header from "../../components/Header";
// import Footer from "../../components/Footer";
// import { useRouter } from 'next/router'
// import { getReports } from "../../src/slice/directReports";
// import { useSelector, useDispatch } from "react-redux";
// import { store } from '../../src/store';
const Reportslug = () => {
//   const router = useRouter()
//   useEffect(() => {
//     if(router?.query?.reportslug){
//     store.dispatch(getReports(router?.query?.reportslug));
//   }
//   },[router?.query?.reportslug]);
//   useEffect(()=>{

//   },[store.getState()])
//   const DownloadReport = (string) => {
    
//     var b64 = string;
    
//     var bin = window.atob(b64);
  
//     var link = document.createElement('a');
    
//     link.download = `Report.pdf`;
//     link.href = 'data:application/octet-stream;base64,' + b64;
    
//     link.click();
//   }
// const handleReport = () =>{
//     if (finalReport==""){
//      alert("No Reports" );
//     }
//     else{
//        return  DownloadReport(finalReport);
//     }
// }
  


  return (
    <div>
      {/* <Header />
      <div>
      <div>
            <h1>{router?.query?.reportslug}</h1>
            <h1> hello from Direct Report </h1>
            {
               <div> <button onClick={ handleReport}>Downlaod Report</button></div>
            }
        </div>
        <Footer />
      </div> */}
    </div>
  );
};
export default Reportslug;
