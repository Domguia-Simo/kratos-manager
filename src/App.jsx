import { useState } from 'react'
import { BrowserRouter ,Routes ,Route  ,Navigate } from 'react-router-dom'
import Index from './pages/auths/_index.jsx'
import AuthLayout from './layouts/AuthLayouts.jsx'
import OTP from './pages/auths/otp.jsx'
import Login from './pages/auths/login.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import Dashboard from './pages/dashboard/dashboard.jsx'
import Partner from './pages/dashboard/partners/partners.jsx'
import AddPartner from './pages/dashboard/partners/addPartner.jsx'
import Transaction from './pages/dashboard/transaction.jsx'
import PartnerDetail from './pages/dashboard/partners/partnerDetail.jsx'
import PaymentAccount from './pages/dashboard/paymentAccount.jsx'
import ChoosePartner from './pages/dashboard/partners/choosePartner.jsx'
import ChooseSubPartner from './pages/dashboard/partners/chooseSubPartner.jsx'
import PartnerPayment from './pages/dashboard/partnerPayment.jsx'
import PendingTransaction from './pages/dashboard/pendingTransactions.jsx'
import ConsultTransaction from './pages/dashboard/consultTransaction.jsx'
import ValidateTransaction from './pages/dashboard/validateTransaction.jsx'


function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        {/* <Route path='/' element={<LandingPage/>} /> */}
        <Route path='/' element={<AuthLayout/>}>
          <Route index path='' element={<Index/>} />
          <Route index path='login' element={<Login/>} />
          <Route index path='otp' element={<OTP/>} />
        </Route>

        <Route path='/dashboard' element={<DashboardLayout/>}>
          <Route index path='' element={<Dashboard/>} />
          <Route index path='partner' element={<Partner/>} />
          <Route index path='add-partner' element={<AddPartner/>} />
          <Route index path='partner-detail' element={<PartnerDetail/>} />
          <Route index path='choose-partner' element={<ChoosePartner/>} />

          <Route index path='choose-sub-partner' element={<ChooseSubPartner/>} />

          <Route index path='partner-payment' element={<PartnerPayment/>} />

          <Route index path='transaction' element={<Transaction/>} />
          <Route index path='pending-transactions' element={<PendingTransaction/>} />
          <Route index path='transaction-consultation/:id' element={<ConsultTransaction/>} />
          <Route index path='validate-transaction' element={<ValidateTransaction/>} />


          <Route index path='payment-account' element={<PaymentAccount/>} />

        </Route>

      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
