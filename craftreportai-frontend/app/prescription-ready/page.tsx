import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from 'lucide-react'

export default function PrescriptionReadyPage() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 text-white">
      {/* Optional: Back to dashboard link, if this page is reached after processing */}
      <div className="absolute top-4 left-4">
        <Link href="/dashboard" className="inline-flex items-center space-x-2 text-gray-400 hover:text-gray-200">
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au tableau de bord</span>
        </Link>
      </div>

      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Hi, Ahmed <span role="img" aria-label="waving hand" className="text-yellow-400">👋</span>
        </h1>
        <p className="text-2xl md:text-3xl text-gray-300">
          Your prescription is ready!
        </p>
        {/* You can add more elements here, e.g., a button to view the prescription */}
        <div className="mt-8">
          <Link href="/prescriptions">
            <Button className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3">
              View Prescription
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
