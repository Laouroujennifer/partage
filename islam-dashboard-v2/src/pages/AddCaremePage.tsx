import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'

import { Card } from '../components/ui/Card'
import { ArrowLeft, Save } from 'lucide-react'
export function AddCaremePage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
  })
  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      console.log('Carême créé:', formData)
      navigate('/configuration/careme')
    }, 1000)
  }
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/configuration/careme')}
          className="mb-6 flex items-center gap-2 text-[#C9A961] hover:text-[#b09355] transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Retour</span>
        </button>

        <Card>
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-10 w-10 rounded-lg bg-[#C9A961] flex items-center justify-center">
                <ArrowLeft className="h-5 w-5 text-white rotate-180" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#2D1B4E]">
                  Définir un nouveau carême
                </h1>
                <p className="text-sm text-gray-500">
                  Créez une nouvelle période de carême
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border border-[#C9A961] rounded-lg p-5 bg-white">
              <div className="mb-4">
                <label className="block font-semibold mb-2">
                  Date de début <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  className="w-full rounded border border-[#2D1B4E] bg-white p-3 cursor-pointer"
                  required
                  value={formData.startDate}
                  onChange={(e) => handleChange('startDate', e.target.value)}
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Date de fin <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  className="w-full rounded border border-[#2D1B4E] bg-white p-3 cursor-pointer"
                  required
                  value={formData.endDate}
                  onChange={(e) => handleChange('endDate', e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/configuration/careme')}
              >
                Annuler
              </Button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#2D1B4E] text-white font-semibold rounded-lg px-8 py-3 flex items-center gap-2 active:scale-95 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Save className="w-5 h-5" />
                {isSubmitting ? 'Enregistrement...' : 'Créer le carême'}
              </button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  )
}
