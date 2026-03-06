"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import Link from "next/link";
import { Star, MapPin, UtensilsCrossed, Heart } from "lucide-react";

export default function HomePage() {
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
          title="אחד המקומות הטובים בבאר שבע"
          description="בר ומסעדה עם אוכל איכותי, מוזיקה מעולה, וייב צעיר, ואפשרויות טבעוניות. המקום האהוב על תושבי העיר לילה שלם של אוכל, משקאות, וחברים טובים."
          tag="⭐ 4.9 דירוג מ-624 ביקורות"
          tagIcon={Star}
          tagAnimation="slide-up"
          background={{
            variant: "noiseDiagonalGradient",
          }}
          kpis={[
            {
              value: "4.9",
              label: "דירוג מהלקוחות",
            },
            {
              value: "624",
              label: "ביקורות חיוביות",
            },
            {
              value: "מ-₪50",
              label: "טווח מחירים",
            },
          ]}
          enableKpiAnimation={true}
          buttons={[
            {
              text: "צפה בתפריט",
              href: "/menu",
            },
            {
              text: "הזמן אונליין",
              href: "#contact",
            },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/nightlife-people-having-fun-bars-clubs_23-2149088580.jpg?_wi=1"
          imageAlt="אווירת בר רינגלבלום 13"
          mediaAnimation="blur-reveal"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="על המקום"
          tagIcon={MapPin}
          title="רינגלבלום 13 - מקום אהוב בבאר שבע"
          description="רינגלבלום 13 הוא בר ומסעדה בבאר שבע המציע אוכל רחוב איכותי, מנות טבעוניות, שירות מצוין, ומוזיקה עם אווירה צעירה ודינמית. המקום ידוע כאחד המקומות האהובים בעיר עם מאות ביקורות חיוביות ודירוג גבוה מאוד."
          metrics={[
            {
              value: "2020",
              title: "שנת הפתיחה",
            },
            {
              value: "24/7",
              title: "שירות מעולה",
            },
          ]}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/row-decorative-light-bulbs-hanging-cafe_181624-58119.jpg?_wi=1"
          imageAlt="פנים הבר מודרני"
          mediaAnimation="blur-reveal"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="המנות הפופולריות שלנו"
          description="תפריט מגוון עם מנות מיוחדות הכוללות בשר, דגים, עוף, וגם אפשרויות טבעוניות."
          tag="תפריט"
          tagIcon={UtensilsCrossed}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          products={[
            {
              id: "1",
              name: "המבורגר עסיסי",
              price: "₪45",
              variant: "בחירת בשר אנגוס וטחינה",
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-veggie-burger-with-black-buns-cutting-board_23-2148784540.jpg?_wi=1",
              imageAlt: "המבורגר עסיסי",
            },
            {
              id: "2",
              name: "עראיס מיוחל",
              price: "₪38",
              variant: "בשר טחון עם תבלינים מרוקאים",
              imageSrc: "http://img.b2bpic.net/free-photo/creative-composition-tasty-food_23-2148949081.jpg?_wi=1",
              imageAlt: "עראיס מיוחל",
            },
            {
              id: "3",
              name: "קרפצ'יו בשר",
              price: "₪52",
              variant: "בשר טרי עם שמן זית וביצים",
              imageSrc: "http://img.b2bpic.net/free-photo/red-cabbage-dish-wooden-plate_23-2148224118.jpg?_wi=1",
              imageAlt: "קרפצ'יו בשר",
            },
            {
              id: "4",
              name: "עוף קריספי",
              price: "₪42",
              variant: "כנפיים ודדים מטוגנים בזהב",
              imageSrc: "http://img.b2bpic.net/free-photo/crispy-chicken-drumsticks-grilled-kfc-style-with-crackers_114579-765.jpg?_wi=1",
              imageAlt: "עוף קריספי",
            },
            {
              id: "5",
              name: "שווארמה טבעונית",
              price: "₪28",
              variant: "ירקות עם תבלינים לבנוניים",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-tasty-wraps_1147-47.jpg?_wi=1",
              imageAlt: "שווארמה טבעונית",
            },
            {
              id: "6",
              name: "חמוצי הבית",
              price: "₪18",
              variant: "תערובת ירקות ותבלינים",
              imageSrc: "http://img.b2bpic.net/free-photo/jar-pickled-red-onions-white-background-concept-fermented-vegetarian-food_127032-3376.jpg?_wi=1",
              imageAlt: "חמוצי הבית",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",
              name: "דור מוביל",
              imageSrc: "http://img.b2bpic.net/free-photo/people-spending-time-together-experiencing-time-expansion_23-2151338335.jpg?_wi=1",
              imageAlt: "דור מוביל",
            },
            {
              id: "2",
              name: "תומר כהן",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-fashionable-boy-front-white-curtain_23-2148184877.jpg?_wi=1",
              imageAlt: "תומר כהן",
            },
            {
              id: "3",
              name: "יעל לוי",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-slim-sensual-girl-gray-dress-leaning-ag_613910-8706.jpg?_wi=1",
              imageAlt: "יעל לוי",
            },
            {
              id: "4",
              name: "אביב ישראלי",
              imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-pack-expressive-businessman-character-with-blue-suit_23-2147610688.jpg?_wi=1",
              imageAlt: "אביב ישראלי",
            },
            {
              id: "5",
              name: "ניצה גבריאלי",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-holding-chocolate-heart_1163-89.jpg?_wi=1",
              imageAlt: "ניצה גבריאלי",
            },
            {
              id: "6",
              name: "רון טל",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-handsome-young-man-sitting-armchair-against-grey-wall_23-2148130370.jpg?_wi=1",
              imageAlt: "רון טל",
            },
          ]}
          cardTitle="יותר מ-600 לקוחות מרוצים נותנים לנו 4.9 כוכבים"
          cardTag="אתה בטוח אהבת את זה"
          cardTagIcon={Heart}
          cardAnimation="slide-up"
          useInvertedBackground={false}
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
              placeholder: "דוא\"ל",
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
          imageSrc="http://img.b2bpic.net/free-photo/teenager-light-movie-projector_23-2149489814.jpg?_wi=1"
          imageAlt="אווירה בבר"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          buttonText="שלח הודעה"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/exterior-modern-buildings_1127-3169.jpg?_wi=1"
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