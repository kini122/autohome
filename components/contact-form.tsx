"use client"

"use client"
import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type FormState = {
  name: string
  email: string
  phone: string
  interest: string
  message: string
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", interest: "", message: "" })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSuccess(null)
    setError(null)

    // basic validation
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in your name, email, and message.")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error("Failed to submit")
      setSuccess("Thanks! We’ll get back to you shortly.")
      setForm({ name: "", email: "", phone: "", interest: "", message: "" })
    } catch (err) {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Form */}
        <form onSubmit={onSubmit} className="rounded-xl border bg-card p-6" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Get in touch
          </h2>
          <p className="mt-2 text-foreground/80">Tell us about your project and we’ll craft a solution for you.</p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="mt-2"
                placeholder="Your full name"
                required
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                type="email"
                id="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="mt-2"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="phone" className="text-sm font-medium">
                Phone
              </label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="mt-2"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="text-sm font-medium">Service Interest</label>
              <Select value={form.interest} onValueChange={(val) => setForm((f) => ({ ...f, interest: val }))}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lighting">Smart Lighting</SelectItem>
                  <SelectItem value="security">Security & Surveillance</SelectItem>
                  <SelectItem value="curtains">Automated Curtains</SelectItem>
                  <SelectItem value="locks">Smart Locks</SelectItem>
                  <SelectItem value="hvac">Climate Control</SelectItem>
                  <SelectItem value="integration">Whole Home Integration</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-2"
                placeholder="How can we help you?"
                rows={5}
                required
              />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <Button type="submit" disabled={loading} className="bg-primary text-primary-foreground hover:opacity-90">
              {loading ? "Sending..." : "Submit"}
            </Button>
            {success && (
              <p role="status" className="text-sm text-green-700">
                {success}
              </p>
            )}
            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}
          </div>
        </form>

        {/* Info */}
        <div className="space-y-4">
          <div className="rounded-xl border bg-card p-6">
            <h3 className="text-lg font-semibold">Company Information</h3>
            <dl className="mt-4 grid grid-cols-1 gap-2 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-foreground/70">Address</dt>
                <dd>123 Innovation Drive, Smart City, SC 12345</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-foreground/70">Phone</dt>
                <dd>+1 (555) 123-4567</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-foreground/70">Email</dt>
                <dd>hello@nexorehome.com</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-foreground/70">Business Hours</dt>
                <dd>Mon–Fri, 9:00 AM–6:00 PM</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center gap-3">
              <a className="text-primary hover:underline" href="#" aria-label="LinkedIn">
                LinkedIn
              </a>
              <a className="text-primary hover:underline" href="#" aria-label="Instagram">
                Instagram
              </a>
              <a className="text-primary hover:underline" href="#" aria-label="Facebook">
                Facebook
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border">
            <iframe
              title="NexOreHome Location"
              src="https://maps.google.com/maps?q=Smart%20City%20SC%2012345&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
