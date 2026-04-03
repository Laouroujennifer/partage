import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
// Suppression de l'import Input inutilisé
import { Card } from '../components/ui/Card'
import { ArrowLeft, Save } from 'lucide-react'

export function EditHaditPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    source: '',
    date: '',
    caremeId: '',
  })

  useEffect(() => {
    // Correction de l'erreur "cascading renders" :
    // On simule un chargement asynchrone (comme une vraie API)
    const loadHaditData = async () => {
      // En production, tu ferais : const response = await fetch(...)
      const mockData = {
        title: 'La sincérité dans les actes',
        content: 'Les actes ne valent que par les intentions...',
        source: 'Sahih al-Bukhari',
        date: '2024-07-20',
        caremeId: '1',
      }
      setFormData(mockData)
    }

    loadHaditData()
  }, [id])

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
      console.log('Hadit modifié:', formData)
      navigate('/hadits')
    }, 1000)
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/hadits')}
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
                  Modifier un hadit
                </h1>
                <p className="text-sm text-gray-500">
                  Modifiez les informations de ce hadit
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border border-[#C9A961] rounded-lg p-5 bg-white">
              <div className="mb-4">
                <label className="block font-semibold mb-2">
                  Titre du hadit <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full rounded border border-[#2D1B4E] bg-white p-3"
                  placeholder="Un titre pour votre hadit"
                  required
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-2">
                  Contenu <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="w-full rounded border border-[#2D1B4E] bg-white p-3 min-h-30"
                  placeholder="Le contenu du hadit"
                  maxLength={1000}
                  required
                  value={formData.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                />
                <div className="text-right text-xs text-gray-400 mt-1">
                  {formData.content.length}/1000
                </div>
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-2">
                  Source <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full rounded border border-[#2D1B4E] bg-white p-3"
                  placeholder="Ex: Sahih al-Bukhari, Sahih Muslim..."
                  required
                  value={formData.source}
                  onChange={(e) => handleChange('source', e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="caremeSelect"
                  className="block font-semibold mb-2"
                >
                  Carême associé (optionnel)
                </label>
                <select
                  id="caremeSelect"
                  className="w-full rounded border border-[#2D1B4E] bg-white p-3 cursor-pointer"
                  value={formData.caremeId}
                  onChange={(e) => handleChange('caremeId', e.target.value)}
                >
                  <option value="">Aucun carême (optionnel)</option>
                  <option value="1">Carême du 01/03/2024 au 30/03/2024</option>
                  <option value="2">Carême du 01/04/2024 (en cours)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Date de publication <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  className="w-full rounded border border-[#2D1B4E] bg-white p-3 cursor-pointer"
                  required
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/hadits')}
              >
                Annuler
              </Button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#2D1B4E] text-white font-semibold rounded-lg px-8 py-3 flex items-center gap-2 active:scale-95 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Save className="w-5 h-5" />
                {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  )
}