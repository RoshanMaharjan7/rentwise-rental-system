"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Eraser } from "lucide-react"

interface SignaturePadProps {
  value: string
  onChange: (value: string) => void
  width?: number
  height?: number
}

export function SignaturePad({ value, onChange, width = 300, height = 150 }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasSignature, setHasSignature] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    // Set canvas dimensions
    canvas.width = width
    canvas.height = height

    // Set canvas styles
    context.lineWidth = 2
    context.lineCap = "round"
    context.strokeStyle = "#000"

    // Load existing signature if available
    if (value) {
      const img = new Image()
      img.onload = () => {
        context.drawImage(img, 0, 0)
        setHasSignature(true)
      }
      img.src = value
      img.crossOrigin = "anonymous"
    }
  }, [width, height, value])

  useEffect(() => {
    // Initialize canvas when component mounts
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    // Draw the signature line
    context.beginPath()
    context.moveTo(10, height - 20)
    context.lineTo(width - 10, height - 20)
    context.strokeStyle = "#ccc"
    context.stroke()
    context.strokeStyle = "#000"
  }, [width, height])

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    setIsDrawing(true)
    setHasSignature(true)

    // Get the starting position
    const rect = canvas.getBoundingClientRect()
    let clientX, clientY

    if ("touches" in e) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
    } else {
      clientX = e.clientX
      clientY = e.clientY
    }

    context.beginPath()
    context.moveTo(clientX - rect.left, clientY - rect.top)
  }

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    // Get the current position
    const rect = canvas.getBoundingClientRect()
    let clientX, clientY

    if ("touches" in e) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
      e.preventDefault() // Prevent scrolling on touch devices
    } else {
      clientX = e.clientX
      clientY = e.clientY
    }

    context.lineTo(clientX - rect.left, clientY - rect.top)
    context.stroke()
  }

  const stopDrawing = () => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    context.closePath()
    setIsDrawing(false)

    // Save the signature as a data URL
    const dataUrl = canvas.toDataURL("image/png")
    onChange(dataUrl)
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    context.clearRect(0, 0, canvas.width, canvas.height)

    // Redraw the signature line
    context.beginPath()
    context.moveTo(10, height - 20)
    context.lineTo(width - 10, height - 20)
    context.strokeStyle = "#ccc"
    context.stroke()
    context.strokeStyle = "#000"

    setHasSignature(false)
    onChange("")
  }

  return (
    <div className="flex flex-col items-center">
      <div className="border rounded-md bg-white relative">
        <canvas
          ref={canvasRef}
          className="touch-none"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          style={{ width: `${width}px`, height: `${height}px` }}
        />
        {hasSignature && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-8 w-8 bg-white/80 hover:bg-white/90"
            onClick={clearSignature}
          >
            <Eraser className="h-4 w-4" />
            <span className="sr-only">Clear signature</span>
          </Button>
        )}
      </div>
      {!hasSignature && <p className="text-sm text-muted-foreground mt-1">Sign here</p>}
    </div>
  )
}

