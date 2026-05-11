import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, FileText, MessageCircle } from "lucide-react"

const helpItems = [
  {
    icon: FileText,
    title: "Documentation",
    description: "Access the user manual and system documentation",
    link: "#",
  },
  {
    icon: MessageCircle,
    title: "FAQ",
    description: "Find answers to frequently asked questions",
    link: "#",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "support@bloodbankms.com",
    link: "mailto:support@bloodbankms.com",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "+1 (555) 123-4567",
    link: "tel:+15551234567",
  },
]

export default function HelpPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Help Center</h1>
        <p className="text-sm text-gray-500 mt-1">Get help and support for BloodBank MS</p>
      </div>

      {/* Help Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {helpItems.map((item) => (
          <Card key={item.title} className="hover:shadow-md transition-shadow cursor-pointer">
            <a href={item.link}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-50 rounded-lg">
                    <item.icon className="h-5 w-5 text-[#A32D2D]" />
                  </div>
                  <CardTitle className="text-base font-medium">{item.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">{item.description}</p>
              </CardContent>
            </a>
          </Card>
        ))}
      </div>

      {/* Additional Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">About BloodBank MS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-gray-600">
            BloodBank MS is a smart blood bank inventory management system designed to help hospital staff efficiently manage blood inventory, track donations and transfusions, and forecast demand.
          </p>
          <div className="pt-4 border-t mt-4">
            <p className="text-xs text-gray-400">Version 1.0.0</p>
            <p className="text-xs text-gray-400">© 2024 BloodBank MS. All rights reserved.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
