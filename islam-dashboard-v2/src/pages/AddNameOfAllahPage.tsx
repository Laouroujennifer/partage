import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { ArrowLeft } from 'lucide-react'
export function AddNameOfAllahPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    invocation: '',
  })
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    navigate('/names-of-allah')
  }
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/names-of-allah')}
          className="mb-6 flex items-center gap-2 text-[#C9A961] hover:text-[#b09355] transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Retour</span>
        </button>

        <Card>
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#2D1B4E]">
              Ajouter Nom d&apos;Allah
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Nom d'Allah"
              placeholder="un nom à Allah"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              required
            />

            <Input
              label="Invocation sur le nom"
              multiline
              placeholder="Ajouter l'invocation du nom ici"
              value={formData.invocation}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  invocation: e.target.value,
                })
              }
              required
            />

            <div className="flex justify-center pt-4">
              <Button type="submit" size="lg" className="px-12">
                Ajouter un nouveau nom
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  )
}
