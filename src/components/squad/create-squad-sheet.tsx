'use client'

import { useState } from 'react'
import { X, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MOCK_MUSEUMS } from '@/lib/mock-data'

interface CreateSquadSheetProps {
  onClose: () => void
}

const TIME_OPTIONS = ['上午 10:00', '上午 11:00', '下午 13:00', '下午 14:00', '下午 15:00', '下午 16:00']

export function CreateSquadSheet({ onClose }: CreateSquadSheetProps) {
  const [step, setStep] = useState(1)
  const [selectedMuseumId, setSelectedMuseumId] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [maxMembers, setMaxMembers] = useState(4)
  const [description, setDescription] = useState('')

  const selectedMuseum = MOCK_MUSEUMS.find((m) => m.id === selectedMuseumId)

  function handleSubmit() {
    // In production: call server action to create squad
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="relative bg-white rounded-t-xl shadow-modal max-h-[88dvh] overflow-y-auto hide-scrollbar">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-8 h-1 rounded-full bg-stone-300" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-stone-300/50">
          <h2 className="text-title-3 font-semibold text-ink-black">发起组队</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-300/30 flex items-center justify-center active:scale-95"
          >
            <X size={16} className="text-stone-600" />
          </button>
        </div>

        <div className="px-5 py-5 flex flex-col gap-5">
          {/* Step 1: Select museum */}
          <div>
            <label className="text-body-sm font-medium text-ink-dark block mb-2">
              目标艺术馆
            </label>
            <div className="flex flex-col gap-2">
              {MOCK_MUSEUMS.slice(0, 4).map((museum) => (
                <button
                  key={museum.id}
                  onClick={() => setSelectedMuseumId(museum.id)}
                  className={`flex items-center justify-between p-3 rounded-md border transition-colors ${
                    selectedMuseumId === museum.id
                      ? 'border-ink-black bg-ink-black/5'
                      : 'border-stone-300 bg-white'
                  }`}
                >
                  <div className="text-left">
                    <p className="text-body-sm font-medium text-ink-black">{museum.name}</p>
                    <p className="text-caption text-stone-600">{museum.city}</p>
                  </div>
                  {selectedMuseumId === museum.id && (
                    <div className="w-4 h-4 rounded-full bg-ink-black flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Date */}
          <div>
            <label className="text-body-sm font-medium text-ink-dark block mb-2">
              参观日期
            </label>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Step 3: Time */}
          <div>
            <label className="text-body-sm font-medium text-ink-dark block mb-2">
              参观时间
            </label>
            <div className="flex gap-2 flex-wrap">
              {TIME_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`h-9 px-4 rounded-full text-caption font-medium transition-all ${
                    selectedTime === t
                      ? 'bg-ink-black text-white'
                      : 'border border-stone-300 text-ink-dark bg-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Max members */}
          <div>
            <label className="text-body-sm font-medium text-ink-dark block mb-2">
              人数上限
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMaxMembers((v) => Math.max(2, v - 1))}
                className="w-9 h-9 rounded-full border border-stone-300 flex items-center justify-center text-ink-dark active:scale-95"
              >
                -
              </button>
              <span className="text-title-3 font-semibold text-ink-black w-8 text-center">
                {maxMembers}
              </span>
              <button
                onClick={() => setMaxMembers((v) => Math.min(10, v + 1))}
                className="w-9 h-9 rounded-full border border-stone-300 flex items-center justify-center text-ink-dark active:scale-95"
              >
                +
              </button>
              <span className="text-body-sm text-stone-600">人（含自己）</span>
            </div>
          </div>

          {/* Step 5: Description */}
          <div>
            <label className="text-body-sm font-medium text-ink-dark block mb-2">
              组队描述 <span className="text-stone-300 font-normal">（可选）</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="介绍一下你对参观伴侣的期望..."
              maxLength={100}
              rows={3}
              className="w-full bg-white border border-stone-300 rounded-md px-4 py-3 text-body text-ink-black placeholder:text-stone-300 focus:outline-none focus:border-ink-black resize-none"
            />
            <p className="text-micro text-stone-300 text-right mt-1">{description.length}/100</p>
          </div>

          {/* Submit */}
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!selectedMuseumId || !selectedDate || !selectedTime}
            onClick={handleSubmit}
          >
            发布组队
          </Button>
        </div>
      </div>
    </div>
  )
}
