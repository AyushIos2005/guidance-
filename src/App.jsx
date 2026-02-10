import { Routes, Route, Navigate } from 'react-router-dom'
import {
  SignedIn,
  SignedOut,
  RedirectToSignIn,
  SignIn,
  SignUp
} from '@clerk/clerk-react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
import CounselorRequest from './pages/CounselorRequest'
import Testimonials from './pages/Testimonials'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Home />} />
          <Route path="/testimonials" element={<Testimonials />} />

          {/* Clerk Auth Pages */}
          <Route
            path="/sign-in/*"
            element={
              <SignedOut>
                <SignIn afterSignInUrl="/" />
              </SignedOut>
            }
          />

          <Route
            path="/sign-up/*"
            element={
              <SignedOut>
                <SignUp afterSignUpUrl="/" />
              </SignedOut>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/quiz"
            element={
              <SignedIn>
                <Quiz />
              </SignedIn>
            }
          />

          <Route
            path="/result"
            element={
              <SignedIn>
                <Result />
              </SignedIn>
            }
          />

          <Route
            path="/counselor"
            element={
              <SignedIn>
                <CounselorRequest />
              </SignedIn>
            }
          />

          {/* If not signed in → redirect to login */}
          <Route
            path="/quiz"
            element={
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            }
          />

          <Route
            path="/result"
            element={
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            }
          />

          <Route
            path="/counselor"
            element={
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            }
          />

          {/* Default */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
