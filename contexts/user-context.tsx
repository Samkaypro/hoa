"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type UserType = "none" | "admin" | "resident"

interface UserContextType {
  userType: UserType
  setUserType: (type: UserType) => void
  logout: () => void
  switchToAdmin: () => void
  switchToResident: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [userType, setUserType] = useState<UserType>("none")

  const logout = () => {
    console.log("Logout function called, current userType:", userType)
    setUserType("none")
    console.log("UserType set to none")
  }

  const switchToAdmin = () => {
    console.log("Switching to admin")
    setUserType("admin")
  }

  const switchToResident = () => {
    console.log("Switching to resident")
    setUserType("resident")
  }

  return (
    <UserContext.Provider value={{ userType, setUserType, logout, switchToAdmin, switchToResident }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
