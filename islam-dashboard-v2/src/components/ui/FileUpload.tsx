import React, { useState, useRef } from 'react'
import {  X, Image as ImageIcon, Video } from 'lucide-react'
interface FileUploadProps {
  label: string
  accept?: string
  type?: 'image' | 'video'
  value?: string
  onChange?: (file: File | null) => void
  required?: boolean
}
export function FileUpload({
  label,
  accept = 'image/*',
  type = 'image',
  value,
  onChange,
  required = false,
}: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(value || null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      onChange?.(file)
    }
  }
  const handleRemove = () => {
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    onChange?.(null)
  }
  const Icon = type === 'video' ? Video : ImageIcon
  return (
    <div className="w-full">
      <label className="mb-2 block text-sm font-semibold text-[#2D1B4E]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative">
        {!preview ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-12 transition-colors hover:border-[#C9A961] hover:bg-gray-100 cursor-pointer"
          >
            <Icon className="mb-3 h-12 w-12 text-gray-400" />
            <p className="text-sm text-gray-600">
              Sélectionner une {type === 'video' ? 'vidéo' : 'image'} de votre
              choix pour {label.toLowerCase()}
            </p>
            <p className="mt-1 text-xs text-gray-400">Cliquez pour parcourir</p>
          </div>
        ) : (
          <div className="relative rounded-lg border border-gray-200 bg-white p-4">
            <button
              type="button"
              onClick={handleRemove}
              className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
            {type === 'video' ? (
              <video src={preview} controls className="w-full rounded-lg" />
            ) : (
              <img
                src={preview}
                alt="Preview"
                className="w-full rounded-lg object-cover"
              />
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
          required={required && !preview}
        />
      </div>
    </div>
  )
}
