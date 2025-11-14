"use client";
import React from "react";
import {
  Phone,
  Star,
  FileText,
  MessageCircle,
  Mail,
  MapPin,
  Share2,
} from "lucide-react";

interface ContactItem {
  id: string;
  label: string;
  icon: React.ReactElement;
  link?: string;
}

export const ContactBar: React.FC = () => {
  const items: ContactItem[] = [
  { id: "call", label: "Call Us", icon: <Phone size={20} />, link: "tel:+13109190798" },
  { id: "star", label: "Read Reviews", icon: <Star size={20} /> },
  { id: "form", label: "Request Free Quote", icon: <FileText size={20} /> },  // 🆕 Updated
  { id: "chat", label: "Message", icon: <MessageCircle size={20} /> },       // 🆕 Updated
  { id: "mail", label: "Email Us", icon: <Mail size={20} /> },
  { id: "location", label: "Get Direction", icon: <MapPin size={20} /> },    // 🆕 Updated
  { id: "share", label: "Share Us", icon: <Share2 size={20} /> },            // 🆕 Updated
];


  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 flex flex-col items-end z-50">
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative flex items-center  transition-all duration-300"
        >
          {/* Main button (expands left) */}
          <a
            href={item.link || "#"}
            className="flex items-center justify-start w-12 h-12 bg-blue-800 text-white  overflow-hidden transition-all duration-300 group-hover:w-51"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 flex-shrink-0">
              {item.icon}
            </div>

            {/* Label text (visible only when expanded) */}
            <span className="ml-2 text-blue-800 bg-white h-full flex items-center justify-start px-3 font-semibold whitespace-nowrap transition-all duration-300 opacity-0 group-hover:opacity-100">
              {item.label}
            </span>
          </a>
        </div>
      ))}
    </div>
  );
};