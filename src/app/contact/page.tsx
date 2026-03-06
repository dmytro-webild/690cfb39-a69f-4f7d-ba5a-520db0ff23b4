"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import Link from "next/link";

export default function ContactPage() {
  const navItems = [
    { name: "בית", id: "home" },
    { name: "תפריט", id: "menu" },
    { name: "עלינו", id: "about" },
    { name: "ביקורות", id: "testimonials" },
  ];

  const footerColumns = [
    {
      title: "קישורים",
      items: [
        { label: "בית", href: "/" },
        { label: "תפריט", href: "/menu" },
        { label: "על אודות", href: "/about" },
        { label: "גלריה", href: "/gallery" },
      ],
    },
    {
      title: "יצירת קשר",
      items: [
        {
          label: "רינגלבלום 13, באר שבע",
          href: "https://maps.google.com/maps/place/Ringelblum+13,+Beersheba",
        },
        { label: "052-279-6201", href: "tel:+972522796201" },
        { label: "שבת - ראשון 20:00-04:00", href: "#" },
      ],
    },
    {
      title: "עקבו אחרינו",
      items: [
        { label: "אינסטגרם", href: "https://instagram.com" },
        { label: "פייסבוק", href: "https://facebook.com" },
        { label: "טיקטוק", href: "https://tiktok.com" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="largeSmallSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="רינגלבלום 13"
          navItems={navItems}
          button={{
            text: "הזמן עכשיו",
            href: "#contact",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="צור קשר או הזמן עכשיו"
          description="הזמן שולחן, שלח הודעה, או תקח קשר לתיאום פרטים. אנחנו פתוחים בימי שבת מ-20:00 ואילך."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "שמך",
              required: true,
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "מספר הטלפון שלך",
              required: true,
            },
            {
              name: "email",
              type: "email",
              placeholder: "דוא״ל",
              required: true,
            },
          ]}
          textarea={{
            name: "message",
            placeholder: "כתוב הודעה או בקשה מיוחדת...",
            rows: 5,
            required: true,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/teenager-light-movie-projector_23-2149489814.jpg?_wi=2"
          imageAlt="אווירה בבר"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          buttonText="שלח הודעה"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/exterior-modern-buildings_1127-3169.jpg?_wi=5"
          imageAlt="חזית רינגלבלום 13"
          logoText="רינגלבלום 13"
          copyrightText="© 2025 רינגלבלום 13 בר | כל הזכויות שמורות"
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}