import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { FileUpload } from '../components/ui/FileUpload'
import { ArrowLeft } from 'lucide-react'
export function AddZakatPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: '',
    image: null as File | null,
  })
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    navigate('/zakat')
  }
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/zakat')}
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
                  Ajouter un nouveau Zakat
                </h1>
                <p className="text-sm text-gray-500">
                  Enregistrez un nouveau Zakat dans la base de données
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Nom du Zakat"
              placeholder="Un nom à votre pilier"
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
              label="Description"
              multiline
              placeholder="Donner-nous une description de votre zakat"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
              required
            />

            <FileUpload
              label="Image"
              type="image"
              onChange={(file) =>
                setFormData({
                  ...formData,
                  image: file,
                })
              }
            />

            <Input
              label="Date"
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  date: e.target.value,
                })
              }
              required
            />

            <div className="flex justify-end pt-4">
              <Button type="submit" size="lg" className="px-12">
                Ajouter le Zakat
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  )
}
