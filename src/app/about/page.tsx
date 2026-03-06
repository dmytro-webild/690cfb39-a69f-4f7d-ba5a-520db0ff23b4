"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Star, MapPin, Heart } from "lucide-react";

export default function AboutPage() {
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
          navItems={[
            { name: "בית", id: "/" },
            { name: "תפריט", id: "/menu" },
            { name: "עלינו", id: "/about" },
            { name: "ביקורות", id: "/testimonials" },
          ]}
          button={{
            text: "הזמן עכשיו",
            href: "#contact",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="עלינו - רינגלבלום 13"
          description="סיפור של בר ומסעדה שלדתה קהילה חזקה בבאר שבע. מקום שבו מנות איכותיות, אווירה בלתי שכחה, וסוג של אלכוהול וקוקטיילים משובחים מפגשים בשפע."
          tag="⭐ מקום חברתי למעל 4 שנים"
          tagIcon={Star}
          tagAnimation="slide-up"
          background={{
            variant: "noiseDiagonalGradient",
          }}
          kpis={[
            {
              value: "4+",
              label: "שנים בעסק",
            },
            {
              value: "100%",
              label: "מהוביל בעיר",
            },
            {
              value: "1000+",
              label: "אורחים בחודש",
            },
          ]}
          enableKpiAnimation={true}
          buttons={[
            {
              text: "בחזרה לבית",
              href: "/",
            },
            {
              text: "צפה בגלריה",
              href: "/gallery",
            },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/row-decorative-light-bulbs-hanging-cafe_181624-58119.jpg?_wi=2"
          imageAlt="פנים הבר מודרני"
          mediaAnimation="blur-reveal"
          imagePosition="right"
        />
      </div>

      <div id="about-detail" data-section="about-detail">
        <MetricSplitMediaAbout
          tag="הסיפור שלנו"
          tagIcon={MapPin}
          title="רינגלבלום 13 - משימה ורזון"
          description="הקמנו רינגלבלום 13 עם השאיפה להביא לבאר שבע מקום שבו הצעירים, המקצוענים, וחברים זקנים יכולים להיפגש לארוחה טובה ושיחה משמעותית. כל מנה מבוקשת בקפידה כדי להבטיח את הטעם הטוב ביותר. הקוקטיילים שלנו נוצרים על ידי ברמנים בעלי ניסיון רב."
          metrics={[
            {
              value: "50+",
              title: "מנות בתפריט",
            },
            {
              value: "30+",
              title: "קוקטיילים ומשקאות",
            },
          ]}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/close-up-friends-clinking-glasses_23-2149119639.jpg?_wi=1"
          imageAlt="ידידים חוגגים עם משקאות"
          mediaAnimation="blur-reveal"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",
              name: "דור מוביל",
              imageSrc: "http://img.b2bpic.net/free-photo/people-spending-time-together-experiencing-time-expansion_23-2151338335.jpg?_wi=2",
              imageAlt: "דור מוביל",
            },
            {
              id: "2",
              name: "תומר כהן",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-fashionable-boy-front-white-curtain_23-2148184877.jpg?_wi=2",
              imageAlt: "תומר כהן",
            },
            {
              id: "3",
              name: "יעל לוי",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-slim-sensual-girl-gray-dress-leaning-ag_613910-8706.jpg?_wi=2",
              imageAlt: "יעל לוי",
            },
            {
              id: "4",
              name: "אביב ישראלי",
              imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-pack-expressive-businessman-character-with-blue-suit_23-2147610688.jpg?_wi=2",
              imageAlt: "אביב ישראלי",
            },
            {
              id: "5",
              name: "ניצה גבריאלי",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-holding-chocolate-heart_1163-89.jpg?_wi=2",
              imageAlt: "ניצה גבריאלי",
            },
            {
              id: "6",
              name: "רון טל",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-handsome-young-man-sitting-armchair-against-grey-wall_23-2148130370.jpg?_wi=2",
              imageAlt: "רון טל",
            },
          ]}
          cardTitle="חבריך חוזרים בגלל הטעם והאווירה הזאת"
          cardTag="קהילת רינגלבלום"
          cardTagIcon={Heart}
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/exterior-modern-buildings_1127-3169.jpg?_wi=3"
          imageAlt="חזית רינגלבלום 13"
          logoText="רינגלבלום 13"
          copyrightText="© 2025 רינגלבלום 13 בר | כל הזכויות שמורות"
          columns={[
            {
              title: "קישורים",
              items: [
                {
                  label: "בית",
                  href: "/",
                },
                {
                  label: "תפריט",
                  href: "/menu",
                },
                {
                  label: "על אודות",
                  href: "/about",
                },
                {
                  label: "גלריה",
                  href: "/gallery",
                },
              ],
            },
            {
              title: "יצירת קשר",
              items: [
                {
                  label: "רינגלבלום 13, באר שבע",
                  href: "https://maps.google.com/maps/place/Ringelblum+13,+Beersheba",
                },
                {
                  label: "052-279-6201",
                  href: "tel:+972522796201",
                },
                {
                  label: "שבת - ראשון 20:00-04:00",
                  href: "#",
                },
              ],
            },
            {
              title: "עקבו אחרינו",
              items: [
                {
                  label: "אינסטגרם",
                  href: "https://instagram.com",
                },
                {
                  label: "פייסבוק",
                  href: "https://facebook.com",
                },
                {
                  label: "טיקטוק",
                  href: "https://tiktok.com",
                },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}